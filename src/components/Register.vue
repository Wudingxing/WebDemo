<template>
  <div style="display: grid; place-items: center; height: 30vh; color: whitesmoke">
    <h2>注册</h2>
    <form @submit.prevent="register">
      <div class='username_line'>
        <label for="username">用户名:</label>
    	<el-input type="text" style="margin-left:13px; margin-bottom:10px; height: 25px; width: 180px" class="username_box" v-model="username" @keyup.enter="register"/>
        <!-- <input type="text" v-model="username" required> -->
      </div>
      <div class='password_line'>
        <label for="password">密码:  </label>
    		<el-input type="password" style="margin-left:25px;height: 25px; width: 180px" v-model="password" @keyup.enter="register"/>
      </div>
      
    </form>
	<div>	<button @click="register">注册</button>
    <div v-if="message">{{ message }}</div>
  </div></div>
</template>

<script>
import axios from 'axios'

export default {
  data() {
    return {
      username: '',
      password: '',
      message: ''
    }
  },
  methods: {
    async register() {
      try {
        const response = await axios.post('http://localhost:8000/login/register/', {
          username: this.username,
          password: this.password
        }, {
  headers: {
    'Content-Type': 'application/json'
  }
})
        this.message = '注册成功！'
      } catch (error) {
        this.message = error.response.data.username
      }
    }
  }
}
</script>
<style scoped>

	
	</style>