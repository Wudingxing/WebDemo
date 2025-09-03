const {
	defineConfig
} = require('@vue/cli-service')
module.exports = defineConfig({
	devServer: {
		// proxy: {
		// 	'/login': {
		// 		target: 'http://localhost:8000', // Django 服务地址
		// 		changeOrigin: true,
		// 		pathRewrite: {
		// 			'^/login': ''
		// 		},
		// 	},
		// },
	},
	transpileDependencies: true,
	lintOnSave: false,
})
