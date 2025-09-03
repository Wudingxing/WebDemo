<template>

  <el-menu
    :default-active="activeIndex"
    class="el-menu-demo"
    mode="horizontal"
    :ellipsis="false"
    @select="handleSelect"
	router: true

	style="height: 105px;background-color: #004141; --el-fill-color-blank:tansparent;	--el-menu-text-color: aliceblue; --el-menu-hover-bg-color: #005454; border: transparent; --el-menu-active-color: aliceblue;"
  >
    <el-menu-item index="0">
		<a href="/">
      <img
        style="width: 290px; height: 75px; object-fit: cover; margin-bottom:10px; margin-top:10px;"
        src="../assets/images/movie.png"
        alt="web logo"
      />
	  </a>

    </el-menu-item>
	
	<el-button v-if="!isVisibleLogin()" @click="isLoginDialogVisible = true" style="color:floralwhite; height: 30px; margin-top:37px;margin-left:10px; margin-right:20px;background-color:#005454; "><el-icon><Avatar /></el-icon>登录</el-button>
	<el-input v-model="input" style="width: 240px;height:35px; margin-top: 35px;" placeholder="请输入搜索关键字" @keyup.enter="searchInfo"/>
	<el-button :icon="Search" round style="height: 35px; width: 30px; margin-top: 35px; margin-left: 7px; margin-right: 6px;" @click="searchInfo" />
    <el-menu-item @click="clickPersonalCenter" style=" height: 105px;">个人中心</el-menu-item>
    <el-sub-menu style="width: 130px;" index="2" popper-offset="1.5" popper-class="my">
      <template  #title >
		  <el-avatar style="margin-left:8px; size: 20px;" src="https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png"/>
		  </template>
      
      <el-menu-item index="2-2" style="color:aliceblue;" >item two</el-menu-item>
      <el-menu-item index="2-3" style="color:aliceblue;" >item three</el-menu-item>
	  <el-menu-item   @click="logout" style="color:#00aaff;">退出登录</el-menu-item>


    </el-sub-menu>

  </el-menu>
  <Login2 :isDialogVisible="isLoginDialogVisible" @close="updateDialogVisibility"/>

</template>


	

<script setup>
import {Search} from '@element-plus/icons-vue';
import {ref, inject} from 'vue';
import {axios} from 'axios';
import {ElMessage } from 'element-plus';
import { userStore } from '../store/index.js';
import eventBus from '../store/eventBus.js'
import Login2 from './Login2.vue'
import http from '../api/index.js'
import { useRoute, useRouter } from 'vue-router'

const router = useRouter();
const route = useRoute();
const store = userStore();
const input = ref('');


async function searchInfo() {
  if (input.value.trim()) {
    await router.push({
      path: '/',  // 直接跳转到根路径
      query: {
        search: input.value,
        page: 1
      }
    });
  } else {
    await router.push({ path: '/' });
  }
}



const isVisibleLogin = () =>{
	if(localStorage.getItem('refresh_token') != null || localStorage.getItem('access_token') != null){
		return true;
	}
	else{
		return false;
	}
}

const isLoginDialogVisible = ref(false)

function updateDialogVisibility(newValue) {
  isLoginDialogVisible.value = newValue;
}

const clickPersonalCenter = () =>{
	if (store.$state.isShowPersonal){
		store.hidePersonal();
	}
	store.showPersonal();
	router.push({name:'personalCenter'})
}


function logout(){
	store.logout()
}



</script>

<style>
.el-menu--horizontal > .el-menu-item:nth-child(1) {
  margin-right: auto;
  border: transparent!important;
  border-color: transparent!important;
}


/* 修改子菜单宽度 */
.el-menu--collapse .el-menu .el-submenu, .el-menu--popup{
min-width: 125px!important;
}

.el-menu--horizontal>.el-sub-menu.is-active .el-sub-menu__title {
	border-bottom: none;
	}

.el-menu-item.is-active {
  border-bottom-color: transparent!important;
  border-color: transparent!important;
}

::v-deep .el-menu-item.is-active, .el-menu-item:hover, .el-sub-menu.is-active {
  border-color: transparent!important;
  border: none !important;
}

.el-sub-menu__title:hover{
  background-color: #005454 !important;
}



.my {
  border: none !important;
  .el-menu {
	  background-color: #004141;
	  border: none !important;
    .el-menu-item {
	  border: none !important;
      background-color: transparent !important;
      color: #55ffff !important;
      font-weight: 400;
      width: 100%;
      font-size: 14px;
      text-align: center;
      &:not(.is-disabled):hover {
        color: rgb(226, 195, 237) !important;
        background-color: #7d85ca !important;
		border: none !important;
        width: 100%;
        text-align: center;
      }
    }
  }

/*  .el-menu--popup {
    min-width: 6.5rem !important;
    min-height: 7rem !important;
  } */
}
</style>