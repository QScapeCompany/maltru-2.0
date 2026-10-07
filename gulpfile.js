import autoprefixer from "autoprefixer"
import browserSyncLib from "browser-sync"
import cssnano from "cssnano"
import gulp from "gulp"
import clean from "gulp-clean"
import fileInclude from "gulp-file-include"
import filter from "gulp-filter"
import notify from "gulp-notify"
import plumber from "gulp-plumber"
import postcss from "gulp-postcss"
import gulpSass from "gulp-sass"
import * as dartSass from "sass"
import tailwindcss from "tailwindcss"
import named from "vinyl-named"
import webpackStream from "webpack-stream"

const sass = gulpSass(dartSass)
const browserSync = browserSyncLib.create()

const paths = {
  src: {
    pages: "src/pages/**/*.html",
    modules: "src/modules/**/*",
    reusedJs: "src/reused-js/**/*.js",
    reusedScss: "src/reused-scss/**/*.scss",
    assets: "src/assets/**/*",
    images: "src/assets/images/**/*.{jpg,jpeg,png,gif,svg,webp,ico}",
    icons: "src/assets/icons/**/*.{svg,png,ico,webp}",
    fonts: "src/assets/fonts/**/*.{woff,woff2,ttf,eot,otf}",
    documents: "src/assets/documents/**/*.{pdf,doc,docx,xls,xlsx}",
    media: "src/assets/media/**/*.{mp4,webm,ogg,mp3,wav,ogg}",
    mainJs: "src/js/main.js",
    mainScss: "src/scss/main.scss",
    globalsScss: "src/scss/globals.scss",
  },
  dist: {
    base: "dist/",
    assets: "dist/assets/",
    images: "dist/assets/images/",
    icons: "dist/assets/icons/",
    fonts: "dist/assets/fonts/",
    documents: "dist/assets/documents/",
    media: "dist/assets/media/",
    modules: "dist/modules/",
    reusedJs: "dist/reused-js/",
    reusedScss: "dist/reused-scss/",
    js: "dist/js/",
    css: "dist/css/",
  },
};

const errorHandler = notify.onError({
	title: "Gulp Error",
	message: "Error: <%= error.message %>",
	sound: false,
})

const isProduction = process.env.NODE_ENV === "production"

export function cleanDist() {
	return gulp.src(paths.dist.base, { read: false, allowEmpty: true }).pipe(clean())
}

export function html() {
	return gulp
		.src(paths.src.pages)
		.pipe(plumber({ errorHandler }))
		.pipe(
			fileInclude({
				prefix: "@@",
				basepath: "@file",
				context: {
					modules: "src/modules",
				},
			})
		)
		.pipe(gulp.dest(paths.dist.base))
		.pipe(browserSync.stream())
}

export function modules() {
	const htmlFilter = filter("**/*.html", { restore: true })
	const scssFilter = filter("**/*.scss", { restore: true })
	const jsFilter = filter("**/*.js", { restore: true })

	return gulp
		.src("src/modules/**/*")
		.pipe(plumber({ errorHandler }))

		.pipe(htmlFilter)
		.pipe(gulp.dest(paths.dist.modules))
		.pipe(htmlFilter.restore)

		.pipe(scssFilter)
		.pipe(
			sass({
				outputStyle: isProduction ? "compressed" : "expanded",
			}).on("error", sass.logError)
		)
		.pipe(postcss([autoprefixer()]))
		.pipe(gulp.dest(paths.dist.modules))
		.pipe(scssFilter.restore)

		.pipe(jsFilter)
		.pipe(gulp.dest(paths.dist.modules))
		.pipe(jsFilter.restore)

		.pipe(gulp.dest(paths.dist.modules))
		.pipe(browserSync.stream())
}

export function reusedScss() {
	return gulp
		.src(paths.src.reusedScss)
		.pipe(plumber({ errorHandler }))
		.pipe(
			sass({
				outputStyle: isProduction ? "compressed" : "expanded",
			}).on("error", sass.logError)
		)
		.pipe(postcss([autoprefixer()]))
		.pipe(gulp.dest(paths.dist.reusedScss))
		.pipe(browserSync.stream())
}

export function reusedJs() {
	return gulp
		.src(paths.src.reusedJs)
		.pipe(plumber({ errorHandler }))
		.pipe(gulp.dest(paths.dist.reusedJs))
		.pipe(browserSync.stream())
}

export function mainStyles() {
	const postcssPlugins = [
		tailwindcss({
			config: "./tailwind.config.js",
		}),
		autoprefixer(),
	]

	if (isProduction) {
		postcssPlugins.push(cssnano())
	}

	return gulp
		.src(paths.src.mainScss)
		.pipe(plumber({ errorHandler }))
		.pipe(
			sass({
				outputStyle: isProduction ? "compressed" : "expanded",
			}).on("error", sass.logError)
		)
		.pipe(postcss(postcssPlugins))
		.pipe(gulp.dest(paths.dist.css))
		.pipe(browserSync.stream())
}

export function mainScripts() {
	const webpackConfig = {
		mode: "none", // Всегда development
		output: {
			filename: "[name].js",
		},
		resolve: {
			modules: ["src/modules", "src/reused-js", "node_modules"],
			alias: {
				'vue': 'vue/dist/vue.global.js'  // Вместо vue.esm-bundler.js
			}
		},
	}

	// Явно удаляем любые плагины для минификации
	webpackConfig.optimization = {
		minimize: false,
	}

	return gulp
		.src(paths.src.mainJs)
		.pipe(plumber({ errorHandler }))
		.pipe(named())
		.pipe(webpackStream(webpackConfig))
		.pipe(gulp.dest(paths.dist.js))
		.pipe(browserSync.stream())
}

// Общая функция для копирования всех assets
export function assets() {
	return gulp
		.src(
			[
				paths.src.images,
				paths.src.icons,
				paths.src.fonts,
				paths.src.documents,
				paths.src.media,
			],
			{
				base: "src/assets",
				encoding: false, // Важно для бинарных файлов
			}
		)
		.pipe(plumber({ errorHandler }))
		.pipe(gulp.dest(paths.dist.assets))
		.pipe(browserSync.stream())
}

export function watchFiles(done) {
	browserSync.init({
		server: {
			baseDir: paths.dist.base,
			serveStaticOptions: {
				extensions: ["html"],
			},
		},
		port: 3000,
		open: false,
		notify: false,
	})

	// HTML (pages + modules) → html + tailwind
	gulp.watch(["src/pages/**/*.html", "src/modules/**/*.html"], gulp.series(html, mainStyles))

	// SCSS
	gulp.watch("src/scss/**/*.scss", mainStyles)
	gulp.watch(paths.src.reusedScss, gulp.series(reusedScss, mainStyles))
	gulp.watch("src/modules/**/*.scss", gulp.series(modules, mainStyles))

	// JS
	gulp.watch("src/js/**/*.js", mainScripts)
	gulp.watch(paths.src.reusedJs, gulp.series(reusedJs, mainScripts))
	gulp.watch("src/modules/**/*.js", gulp.series(modules, mainScripts))

	// Assets
	gulp.watch(paths.src.assets, assets)

	done()
}

export const build = gulp.series(
	cleanDist,
	gulp.parallel(html, modules, reusedScss, reusedJs, mainStyles, mainScripts, assets)
)

export const prod = gulp.series(
	cleanDist,
	gulp.parallel(html, modules, reusedScss, reusedJs, mainStyles, mainScripts, assets)
)

export const dev = gulp.series(build, watchFiles)

export default dev
