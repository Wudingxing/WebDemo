<template>
  <div style="display: grid; place-items: center; height: 30vh; color: whitesmoke">
    <h2 class='title'>登录</h2>
    <form @submit.prevent="login">
      <div class='username_line'>
        <label for="username">用户名:</label>
		<el-input type="text" class="username_box" v-model="username" @keyup.enter="login"/>
        <!-- <input type="text" v-model="username" required> -->
      </div>
      <div class='password_line'>
        <label for="password">密码:  </label>
			<el-input type="password" style="margin-left:25px;height: 25px; width: 180px" v-model="password" @keyup.enter="login"/>
        <!-- <input type="password" v-model="password" required @keyup.enter="login"> -->
      </div>
	  
	<div style="text-align: center;"><span>还没有账号？<a href="/register">点我注册</a></span></div>
    </form>
	<div>	<button @click="login">登录</button>
	<button @click="logout">注销</button>
	<button @click="changePassword">修改密码</button>
	</div>

	
    <div v-if="message">{{ message }}</div>
  </div>
</template>

<script>
import axios from 'axios'
import { ElMessage } from 'element-plus'
import {userStore} from '../store/index.js'

export default {
  data() {
    return {
      username: '',
      password: '',
      message: '',

    }
  },

  methods: {
	  handleLogin() {
	  		axios.post('http://localhost:8000/api/token/', {
	          username: this.username,
	          password: this.password
	      })
	      .then(response => {
	          // 成功获取Token
	          const accessToken = response.data.access;
	          const refreshToken = response.data.refresh;
	  
	          // 存储Token
	          localStorage.setItem('access_token', accessToken);
	          localStorage.setItem('refresh_token', refreshToken);
	          
	          // 预设axios头部认证信息
	          axios.defaults.headers.common['Authorization'] = `Bearer ${accessToken}`;
	      })
	      .catch(error => {
	          this.message = error.response ? error.response.data.message : error.message;
	          console.error(this.message);
	      });
	  },
    async login() {
      try {
        const response = await axios.post('http://localhost:8000/login/login/', {
          username: this.username,
          password: this.password
        }, {
  headers: {
    'Content-Type': 'application/json'
  }
})
        ElMessage({message:'登录成功',
        type:'success',
        plain:true,
        })
		this.handleLogin()
		userStore().setUser(this.username, this.password)
		// localStorage.setItem('userLogIn', 'true')
      } catch (error) {
        this.message = error.response ? error.response.data.message : error.message;
        console.error(this.message);
      }
    },

	async logout() {
	      try {
	        const response = await axios.post('http://localhost:8000/login/logout/', {
	          username: this.username,
	          password: this.password
	        }, {
	  headers: {
	    'Content-Type': 'application/json'
	  }
	})
			localStorage.removeItem('access_token');
			localStorage.removeItem('refresh_token');
	        ElMessage({message:'账户已注销',
	        type:'success',
	        plain:true,
	        })
	      } catch (error) {
	        this.message = error.response ? error.response.data.message : error.message;
	        console.error(this.message);
			if (this.message === '你还未登录，无法注销'){
				ElMessage({message:'你还未登录，无法注销',
				type:'error',
				plain:true,
				})
			}
	      }
	    },
	async changePassword() {
		  try {
			const response = await axios.post('http://localhost:8000/login/changePW/', {
			  username: this.username,
			  password: this.password
			}, {
	  headers: {
		'Content-Type': 'application/json'
	  }
	})
			this.message = '密码修改成功！'
		  } catch (error) {
			this.message = error.response.data.message
		  }
		},
  },
  
}
</script>
<style scoped>
	
.title {
	margin: 5px;
}

.username_line{
	margin: 10px;
	display: flex;
}

.password_line{
	margin: 10px;
	display: flex;
}
.username_box{
	margin-left:10px;
	height: 25px; 
	width: 180px;
}
	</style>