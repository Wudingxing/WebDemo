<template>
	<div class="all_area" >
		<div class="header">

			<TopTitle></TopTitle>
		</div>

		<div class="main_windows">
		<router-view></router-view>

		<!-- 子页面跳转展示的内容在route-view -->
		</div>
		
	
	</div>
	
	
</template>

<script>

import TitleBox from '../components/TitleBox.vue'
import Part1 from '../components/Part1.vue'
import TitleMenu from '../components/TitleMenu.vue'
import TopTitle from '../components/TopTitle.vue'
import Login2 from '../components/Login2.vue'

export default {
	beforeRouteEnter(to, from, next) {
	document.querySelector('body').setAttribute('style','margin:0;padding:0')
	next()},
	
	components: {
		TitleBox,
		TitleMenu,
		Part1,
		TopTitle,

	},
	methods: {
				
					},


}
	
</script>

<style scoped>

.all_area{
	background: url("~@/assets/images/star3.jpg") center center ;
	background-size:  100% 100%;
	max-width: 100vw;
	overflow-x:hidden;
	/* 设置去除滚动条 */
	/* width: 100vw; */
	height: 100vh;
	/* overflow:hidden; */
	
	/* 背景视差滚动 */
	background-attachment: fixed;
	
	/* background-position-y: 50%; */
	/* height: 110vh; */


	/* position: absolute; */
	/* display: block; */
	/* clear: both; */
	position: relative;
	vertical-align: baseline;

	}

.title_box{
	/* float: left; */
	/* width: 100%; */
	/* position: fixed; */
	clear: both;
}
.main_windows{
	/* position: relative; */
	clear: both;
	/* bottom: 0px; */
	/* height: calc(100vh - 68px); */
	width: 100%;


}

	
</style>