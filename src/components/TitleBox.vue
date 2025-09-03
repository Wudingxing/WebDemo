<template>
<el-menu
	router
    :default-active="$route.path"
    class="el-menu-demo"
    mode="horizontal"
    background-color="#545c64"
    text-color="#fff"
    active-text-color="#ffd04b"
    @select="handleSelect"
	ellipsis:false
	
  >
  
    <el-menu-item index="/">首页</el-menu-item>
    <el-menu-item index="/project/part2">登录</el-menu-item>
	<el-menu-item index="/project/part3">Part3</el-menu-item>
	<el-menu-item index="/project/part4">注册</el-menu-item>
  </el-menu>
</template>

<script>
export default {
	
}

</script>

<style scoped>
.el-menu-demo{
	/* justify-content: center; */
	/* align-items: center; */
	height: 90px;
	min-height: 80%;
	/* position: absolute; */
	/* display: flex; */
}
.el-menu-demo .el-menu-item{
	width: 400px;
	/* flex: 1; */
	/* min-width: 10%; */
	max-width: 20%;
	text-align: center;
}
	
</style>