import js from "@eslint/js"
import prettier from "eslint-config-prettier"
import htmlPlugin from "eslint-plugin-html"
import prettierPlugin from "eslint-plugin-prettier"

export default [
	// Базовые рекомендации ESLint
	js.configs.recommended,

	// Prettier — ВСЕГДА ПОСЛЕ рекомендованных правил
	prettier,

	// JavaScript
	{
		files: ["src/**/*.js"],
		languageOptions: {
			ecmaVersion: "latest",
			sourceType: "module",
			globals: {
				document: "readonly",
				window: "readonly",
				fetch: "readonly",
				console: "readonly",
				setTimeout: "readonly",
				clearTimeout: "readonly",
				setInterval: "readonly",
				clearInterval: "readonly",
				getComputedStyle: "readonly",
				createAnimationObserver: "readonly",
				DataTransfer: "readonly",
				ymaps: "readonly",
				ymaps3: "readonly",

				HTMLElement: "readonly",
				Event: "readonly",
				CustomEvent: "readonly",

				IntersectionObserver: "readonly",
				IntersectionObserverEntry: "readonly",
				requestAnimationFrame: "readonly",

				URL: "readonly",
				URLSearchParams: "readonly",
				FormData: "readonly",
				Headers: "readonly",
				Request: "readonly",
				Response: "readonly",
				navigator: "readonly",
				location: "readonly",
				history: "readonly",
				localStorage: "readonly",

				MutationObserver: "readonly",
				ResizeObserver: "readonly",
				PerformanceObserver: "readonly",

				gsap: "readonly",
				ScrollTrigger: "readonly",
				Dadata: "readonly",
			},
		},
		plugins: {
			html: htmlPlugin,
			prettier: prettierPlugin,
		},
		rules: {
			// ✅ Prettier — единственный форматтер
			"prettier/prettier": "warn",

			// ✅ ЛОГИЧЕСКИЕ правила (можно и нужно)
			"no-unused-vars": "error",
			"no-console": ["warn", { allow: ["warn", "error"] }],
		},
	},

	// HTML (ESLint почти не трогает форматирование HTML)
	{
		files: ["src/**/*.html"],
		plugins: {
			html: htmlPlugin,
		},
	},

	// Игноры
	{
		ignores: ["node_modules/", "dist/", "build/", "*.min.js"],
	},
]
