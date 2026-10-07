// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
	content: [
		"./src/**/*.html",
		"./src/modules/**/*.html",
		"./src/pages/**/*.html",
		"./src/**/*.js",
		"./src/modules/**/*.js",
		"./src/reused-js/**/*.js",
	],
	theme: {
		screens: {
			"2xl": { max: "1535px" },
			xl: { max: "1440px" },
			"2lg": { max: "1100px" },
			lg: { max: "992px" },
			md: { max: "744px" },
			sm: { max: "530px" },
		},
		extend: {
			colors: {
				grayColor: "#f2f3f5",
				grayTextColor: "#909090",
				whiteColor: "#fff",
				bluePrimaryColor: "#4789eb",
				darkTextColor: "#090b18",
				fadeColor: "#0000004D",
			},
			fontFamily: {
				MainFont: ["MainFont", "sans-serif"],
				BoldFont: ["BoldFont", "sans-serif"],
			},
			maxWidth: {
				"container-width": "1300px",
			},
			width: {
				"container-width": "1300px",
				10: "10%",
				20: "20%",
				25: "25%",
				30: "30%",
				33: "33.333333%",
				40: "40%",
				50: "50%",
				60: "60%",
				66: "66.666667%",
				70: "70%",
				75: "75%",
				80: "80%",
				90: "90%",
				100: "100%",
			},
		},
	},
	plugins: [],
}
