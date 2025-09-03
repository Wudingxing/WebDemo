<template>
 <el-dialog  destroy-on-close custom-class="my-custom-dialog" :isDialogVisible.sync="isLoginDialogVisible" v-model="isLoginDialogVisible" @close="emit('close')" width="550">
	 <template #title v-if="!isForgottenPasswordActive">
		<span v-if="isLoginActive" style="font-size: 23px;">登录 | </span>
		<a v-if="!isLoginActive" @click="switchToLogin" class="switch-label">登录</a>

		
		<a v-if="isLoginActive" @click="switchToRegister" class="switch-label">注册</a>
		<span v-if="!isLoginActive" style="font-size: 23px;"> | 注册</span>
		
	 </template>
	 <template #title v-if="isForgottenPasswordActive">
		 <span style="font-size: 23px;">忘记密码 / </span>
		 <a @click="switchToLogin" class="switch-label">登录</a>
	 </template>
    <el-form v-if="!isForgottenPasswordActive" :model="loginForm">
      <el-form-item label="用户名" :label-width="formLabelWidth">
        <el-input v-model="loginForm.username" autocomplete="on" style="width: 200px" @keyup.enter="submitInfo"/>
      </el-form-item>
	  <div class="error-info" v-if="errors_info.username" style="color: red; ">{{errors_info.username}}</div>
      <el-form-item label="密码" :label-width="formLabelWidth">
        <el-input :type="isPasswordVisible ? 'text': 'password'" v-model="loginForm.password" autocomplete="off" @keyup.enter="submitInfo" style="width: 200px"/>
		<el-icon v-if="!isLoginActive" style="cursor: pointer;margin-left: 5px;"
		  @mousedown.prevent="handleMouseDown"
		  @mouseup.prevent="handleMouseUp" 
		  @mouseleave.prevent="handleMouseLeave"><component :is="iconName"></component></el-icon>
      </el-form-item>
	  <div class="error-info" v-if="errors_info.password" style="color: red; ">{{errors_info.password}}</div>
	  <el-form-item v-if="!isLoginActive" label="确认密码" :label-width="formLabelWidth">
	    <el-input style="width: 200px" :type="isPasswordVisible ? 'text': 'password'" v-model="loginForm.confirm_password" @keyup.enter="submitInfo" autocomplete="off" />
	  <el-icon style="cursor: pointer;margin-left: 5px;" 
	    @mousedown.prevent="handleMouseDown"
	    @mouseup.prevent="handleMouseUp" 
	    @mouseleave.prevent="handleMouseLeave"><component :is="iconName"></component></el-icon>
	  <!-- 		<el-icon v-if="!isPasswordVisible" style="cursor: pointer;margin-left: 5px;" @mousedown.prevent="handleMouseDown"
					  @mouseup.prevent="handleMouseUp" 
					  @mouseleave.prevent="handleMouseLeave"><View /></el-icon> -->
<!-- 		<el-icon v-if="isPasswordVisible" style="cursor: pointer;margin-left: 5px;" @mousedown.prevent="handleMouseDown"
		          @mouseup.prevent="handleMouseUp" 
				  @mouseleave.prevent="handleMouseLeave"><Hide /></el-icon> -->
	  </el-form-item>
	  <div class="error-info" v-if="errors_info.confirm_password" style="color: red; ">{{errors_info.confirm_password}}</div>
	  <el-form-item v-if="!isLoginActive" label="手机号" :label-width="formLabelWidth">
	    <el-input v-model="loginForm.phone_number" autocomplete="on" style="width: 200px"/>
	  </el-form-item>
	  <div class="error-info" v-if="errors_info.phone_number" style="color: red; ">{{errors_info.phone_number}}</div>
	  <el-form-item v-if="!isLoginActive" label="验证码" :label-width="formLabelWidth">
		  <el-input style="width: 110px;" v-model="loginForm.sms_code" placeholder="请输入验证码" @keyup.enter="submitInfo"></el-input>
		  <el-button type="success" id="captchaButton" :disabled="buttonDisabled" class='sms_btn' style="margin-left:12px;width: 75px;" @click="getSMScode">{{buttonText}}</el-button>
	  </el-form-item>
	  <div class="error-info" v-if="errors_info.sms_code && !isLoginActive" style="color: red; ">{{errors_info.sms_code}}</div>
    </el-form>
	<div v-if="isLoginActive" style="text-align: center;"><a @click="switchToRegister" class="forgot-label">没有账号? 点我注册 </a>
	<span>  |  </span>
	<a @click="switchToForttenPassword" class="forgot-label"> 忘记密码?</a>
	</div>
	
	
	<el-form v-if="isForgottenPasswordActive && !isChangePasswordVerification" :model="forgetForm">
		<el-form-item v-if="!isChangePasswordVerification" label="用户名" :label-width="formLabelWidth">
		  <el-input v-model="forgetForm.username" autocomplete="on" style="width: 200px" @keyup.enter="submitInfo" />
		</el-form-item>
		<div class="error-info" v-if="errors_info.username" style="color: red; ">{{errors_info.username}}</div>
		<el-form-item v-if="!isChangePasswordVerification" label="手机号" :label-width="formLabelWidth">
		  <el-input v-model="forgetForm.phone_number" autocomplete="on" style="width: 200px"/>
		</el-form-item>
		<div class="error-info" v-if="errors_info.phone_number" style="color: red; ">{{errors_info.phone_number}}</div>
		<el-form-item v-if="!isChangePasswordVerification" label="验证码" :label-width="formLabelWidth">
				  <el-input style="width: 110px;" v-model="forgetForm.sms_code" placeholder="请输入验证码" @keyup.enter="submitInfo"></el-input>
				  <el-button type="success" id="captchaButton" :disabled="buttonDisabled" class='sms_btn' style="margin-left:12px;width: 75px;" @click="getSMScode">{{buttonText}}</el-button>
		</el-form-item>
		<div class="error-info" v-if="errors_info.sms_code && !isLoginActive" style="color: red; ">{{errors_info.sms_code}}</div>
		
<!-- 		<el-form-item v-if="isChangePasswordVerification" label="新密码" :label-width="formLabelWidth">
		  <el-input style="width: 200px" :type="isPasswordVisible ? 'text': 'password'" v-model="forgetForm.password" @keyup.enter="submitInfo" autocomplete="off" />
		  <el-icon style="cursor: pointer;margin-left: 5px;" 
		    @mousedown.prevent="handleMouseDown"
		    @mouseup.prevent="handleMouseUp" 
		    @mouseleave.prevent="handleMouseLeave"><component :is="iconName"></component></el-icon>
		</el-form-item>
		<div class="error-info" v-if="errors_info.password" style="color: red; ">{{errors_info.password}}</div>
		<el-form-item v-if="isChangePasswordVerification" label="确认密码" :label-width="formLabelWidth">
		  <el-input style="width: 200px" :type="isPasswordVisible ? 'text': 'password'" v-model="forgetForm.confirm_password" @keyup.enter="submitInfo" autocomplete="off" />
		  <el-icon style="cursor: pointer;margin-left: 5px;" 
		    @mousedown.prevent="handleMouseDown"
		    @mouseup.prevent="handleMouseUp" 
		    @mouseleave.prevent="handleMouseLeave"><component :is="iconName"></component></el-icon>
		</el-form-item>
		<div class="error-info" v-if="errors_info.confirm_password" style="color: red; ">{{errors_info.confirm_password}}</div> -->
	</el-form>
	<el-form v-if="isChangePasswordVerification" :model="forgetForm">
		<el-form-item v-if="isChangePasswordVerification" label="新密码" :label-width="formLabelWidth">
		  <el-input style="width: 200px" :type="isPasswordVisible ? 'text': 'password'" v-model="forgetForm.password" @keyup.enter="submitInfo" autocomplete="off" />
		  <el-icon style="cursor: pointer;margin-left: 5px;" 
		    @mousedown.prevent="handleMouseDown"
		    @mouseup.prevent="handleMouseUp" 
		    @mouseleave.prevent="handleMouseLeave"><component :is="iconName"></component></el-icon>
		</el-form-item>
		<div class="error-info" v-if="errors_info.password" style="color: red; ">{{errors_info.password}}</div>
		<el-form-item v-if="isChangePasswordVerification" label="确认密码" :label-width="formLabelWidth">
		  <el-input style="width: 200px" :type="isPasswordVisible ? 'text': 'password'" v-model="forgetForm.confirm_password" @keyup.enter="submitInfo" autocomplete="off" />
		  <el-icon style="cursor: pointer;margin-left: 5px;" 
		    @mousedown.prevent="handleMouseDown"
		    @mouseup.prevent="handleMouseUp" 
		    @mouseleave.prevent="handleMouseLeave"><component :is="iconName"></component></el-icon>
		</el-form-item>
		<div class="error-info" v-if="errors_info.confirm_password" style="color: red; ">{{errors_info.confirm_password}}</div>
	</el-form>
    <template #footer>
      <div style="text-align: center;" class="dialog-footer">
	  <el-button type="primary" @click="submitInfo">
		确认
	  </el-button>
        <el-button @click="closeDialog">取消</el-button>
      </div>
	    </template>
	  </el-dialog>
</template>

<script setup>
import axios from 'axios'
import { ElMessage } from 'element-plus'
import {userStore} from '../store/index.js'
import { reactive, ref, watch, toRefs, defineEmits, addEventListener, onMounted, computed} from 'vue'
import eventBus from '../store/eventBus.js'
import { View, Hide } from '@element-plus/icons-vue';
import http from '../api/index.js'

const store = userStore()
// console.log(localStorage.getItem('access_token'))
// const isLoginDialogVisible = ref(false)
const formLabelWidth = '140px'

const isLoginActive = ref(true)
const isForgottenPasswordActive = ref(false)
const isChangePasswordVerification = ref(false)
const isPasswordVisible = ref(false)
const buttonText = ref('获取验证码')
const buttonDisabled = ref(false)
let timer = null;
const iconName = computed(() => (isPasswordVisible.value ? Hide : View));

const loginForm = reactive({
  username: '',
  password: '',
  phone_number: '',
  confirm_password: '',
  sms_code: '',
  message: '', 
  email: '',
})
const forgetForm = reactive({
  username: '',
  phone_number: '',
  password: '',
  confirm_password: '',
  sms_code: '',
  message: '',
  email: '',
  })

const errors_info = reactive({
	username: '',
	password: '',
	sms_code: '',
	phone_number: '',
	email:'',
	confirm_password: '',
	message: '',
	
})

const props = defineProps({
  isDialogVisible: Boolean
});

const { isDialogVisible } = toRefs(props);

// 局部状态，以响应 prop 的变化
const isLoginDialogVisible = ref(isDialogVisible.value);

// 监听 prop 的变化来更新局部状态
watch(isDialogVisible, (newVal) => {
  isLoginDialogVisible.value = newVal;
  cleanError();
  cleanForgetForm();
  cleanLoginForm();
  isChangePasswordVerification.value = false;
});

// 监听忘记密码第一界面验证码是否成功
watch(forgetForm.message, (newValue) =>{
	if(isForgottenPasswordActive.value && newValue === '验证成功'){
		isChangePasswordVerification.value = true;
		
	}
});

// 监听输入框内容是否清除,若清除则同步清除错误信息
watch(
  () => loginForm.username,
  (newVal, oldVal) => {
      errors_info.username = ''; 
  }
);

watch(
  () => loginForm.password,
  (newVal, oldVal) => {
      errors_info.password = ''; 
  }
);

watch(
  () => loginForm.sms_code,
  (newVal, oldVal) => {
      errors_info.sms_code = ''; 
  }
);

watch(
  () => loginForm.phone_number,
  (newVal, oldVal) => {
      errors_info.phone_number = ''; 
  }
);

watch(
  () => loginForm.confirm_password,
  (newVal, oldVal) => {
      errors_info.confirm_password = ''; 
  }
);

watch(
  () => forgetForm.sms_code,
  (newVal, oldVal) => {
      errors_info.sms_code = ''; 
  }
);
watch(
  () => forgetForm.confirm_password,
  (newVal, oldVal) => {
      errors_info.confirm_password = ''; 
  }
);
watch(
  () => forgetForm.password,
  (newVal, oldVal) => {
      errors_info.password = ''; 
  }
);
watch(
  () => forgetForm.username,
  (newVal, oldVal) => {
      errors_info.username = ''; 
  }
);
watch(
  () => forgetForm.phone_number,
  (newVal, oldVal) => {
      errors_info.phone_number = ''; 
  }
);

const emit = defineEmits(['update:isDialogVisible']);

// 封装对话框关闭逻辑，通知父组件关闭对话框
function closeDialog() {
  isLoginDialogVisible.value = false;
  
  // 发射事件通知父组件
  emit('update:isDialogVisible', false);
  emit('close');
  
}

function cleanError() {
	for (const key in errors_info) {
	  errors_info[key] = '';
	}
}

function cleanLoginForm() {
	for (const key in loginForm) {
	  loginForm[key] = '';
	}
}

function cleanForgetForm() {
	for (const key in forgetForm) {
	  forgetForm[key] = '';
	}
}

function switchToLogin() {
      isLoginActive.value = true;
	  isForgottenPasswordActive.value = false;
	  isChangePasswordVerification.value = false;
	  cleanError();
	  cleanForgetForm();
	  cleanLoginForm();
    }

function switchToRegister() {
      isLoginActive.value = false;
	  
	  cleanError();
	  cleanLoginForm();
    }
function switchToForttenPassword(){
	isLoginActive.value = false;
	isForgottenPasswordActive.value = true;
	cleanError();
	cleanLoginForm();
	
}

const handleMouseDown = () => {
      timer = setTimeout(() => {
        isPasswordVisible.value = true; // 长按超过500毫秒，显示密码
      }, 50); // 50ms定义为长按的阈值
    };
    
const handleMouseUp = () => {
  clearTimeout(timer);
  isPasswordVisible.value = false; // 释放鼠标按钮，隐藏密码
};

const handleMouseLeave = () => {
	  clearTimeout(timer); // 如果在长按期间鼠标离开按钮，取消显示密码
	  isPasswordVisible.value = false;
	};

function getSMScode(){
	let countdown = 10;
	if (loginForm.phone_number || forgetForm.phone_number){
		buttonText.value = `${countdown} s`;
		buttonDisabled.value = true;
		
		
		const timer = setInterval(() => {
		  countdown--;
		  buttonText.value = `${countdown} s`;
		  if (countdown === 0) {
		    clearInterval(timer);
		    buttonText.value = '获取验证码';
		    buttonDisabled.value = false;
		  }
		}, 1000);
	}
	else{
	errors_info.phone_number = '手机号不能为空！'
	}
}

async function handleLogin(){

			await axios.post('http://localhost:8000/api/token/', {
	        username: loginForm.username,
	        password: loginForm.password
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
	        errors_info.message = error.response ? error.response.data.message : error.message;
	        console.error(errors_info.message);
	    });
}



async function Login(form) {
      try {
        const response = await axios.post('http://localhost:8000/login/login/', {
          username: form.username,
          password: form.password
        }, {
		headers: {
		'Content-Type': 'application/json'
			}
		})
		if(response.status === 200){
        ElMessage({message:'登录成功',
        type:'success',
        plain:true,
        })
		handleLogin();

		closeDialog();
		setTimeout(function(){
			window.location.reload();
		}, 1000)
		
		}
		else{
			ElMessage({message:response.status,
			type:'error',
			plain:true,
			})
		}
		
      } catch (error) {
        errors_info.message = error.response ? error.response.data.message : error.message;
		ElMessage({message:errors_info.message,
		type:'error',
		plain:true,
		})
		

      }
    }
	
async function Register(form) {
      try {

        const response = await axios.post('http://localhost:8000/login/register/', {
          username: form.username,
          password: form.password,
		  phone_number: form.phone_number
        }, {
  headers: {
    'Content-Type': 'application/json'
  }
})

	if (response.status===201){
		
        form.message = '注册成功！'
		ElMessage({message: '注册成功！',
		type:'success',
		plain:true,
		})
		closeDialog()
      }
	else{

		ElMessage({message: response.data.message,
		type:'error',
		plain:true,
		})
		
	}
	  } catch (error) {

		console.log(error)
        errors_info.message = error.response ? error.response.data.message : error.message;
		ElMessage({message: errors_info.message,
		type:'error',
		plain:true,
		})
      }
    }
	

	
async function changePassword(form) {
		  try {
			const response = await http.post('http://localhost:8000/login/changePW/', {
			  username: form.username,
			  password: form.password,
			}, {
	  headers: {
		'Content-Type': 'application/json'
	  }
	})
			form.message = '密码修改成功！'
		  } catch (error) {
			form.message = error.response.data.message
			ElMessage({message: form.message,
			type:'error',
			plain:true,
			})
		  }
		}
		
async function smsVerify(form){
	try {
			const response = await axios.post('http://localhost:8000/login/verification/', {
			  username: form.username,
			  phone_number: form.phone_number,
			  sms_code: form.sms_code
			}, {
	  headers: {
		'Content-Type': 'application/json'
	  }
	})
			form.message = "验证成功";
			ElMessage({message: "验证成功",
			type:'success',
			plain:true,
			})
		  } catch (error) {
			form.message = error.response.data.message
			ElMessage({message: form.message,
			type:'error',
			plain:true,
			})
		  }
}



const validateField = (field, form) => {
	switch(field) {
		// 登录和注册
	    case 'username':
		if (isLoginActive.value){
	      errors_info.username = !form[field] ? '用户名不能为空' : /^[a-zA-Z0-9]+$/.test(form[field]) ? null : '用户名必须由字母和数字组成';
		}
		else if(!isLoginActive.value){
			errors_info.username = !form[field] ? '用户名不能为空' : /^(?=.*\d)(?=.*[a-zA-Z])[a-zA-Z\d]{8,14}$/.test(loginForm.username) ? null : '用户名必须包含字母和数字，长度为8至14位';			}
	      break;
		  
	    case 'password':
		if (isLoginActive.value){
			errors_info.password = form[field] ? null : '密码不能为空'
			}
			
		else if(!isLoginActive.value){
	      errors_info.password = !form[field] ? '密码不能为空' : /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,20}$/.test(form[field]) ? null : '密码必须含大小写字母和数字，并且长度为8至20位';
		  }
		  break;
		  
	    // case 'email':
	    //   errors_info.email = form[field] && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form[field]) ? null : '无效的邮箱地址';
	    //   break;
		
		case 'confirm_password':
		if(!isLoginActive.value){
			errors_info.confirm_password = form['confirm_password'] && form['confirm_password'] != form['password'] ? '两次密码输入不一致' : null;
			}
			break;
		
		case 'sms_code':
		if(!isLoginActive.value){
			errors_info.sms_code = !form[field] ? '验证码不能为空' : /^\d{6}$/.test(form[field]) ? null : '验证码必须为6位数字';
			}
			break;
			
		case 'phone_number':
		if(!isLoginActive.value){
			errors_info.phone_number = !form[field] ? '手机号码不能为空' : /^1\d{10}$/.test(form[field]) ? null : '您输入的手机号码格式不正确！';
			break;
			}
	    default:
	      console.error('未知的字段: ' + field);
}}



function submitInfo(){
	cleanError();
	var verification = false;

	
	// 登录
	if (isLoginActive.value){
		if (!loginForm.username){
			errors_info.username = '用户名不能为空';
		}
		else if (!/^[a-zA-Z0-9]+$/.test(loginForm.username)) {
		    errors_info.username = '用户名必须由字母和数字组成';
		  }
		else if(!loginForm.password){
			errors_info.password = '你还未输入密码';
		}
		// else if(!loginForm.sms_code){
		// 	errors_info.sms_code = '你还未输入验证码';
		// }
		// else if(!/^\d{6}$/.test(loginForm.sms_code)){
		// 	errors_info.sms_code = '验证码必须为6位数字';
		// }
		else{
			verification = true;
		}

	}
	// 注册
	else if(!isLoginActive.value && !isForgottenPasswordActive.value){
		if (!loginForm.username){
			errors_info.username = '用户名不能为空';
		}
		else if (!/^(?=.*\d)(?=.*[a-zA-Z])[a-zA-Z\d]{8,14}$/.test(loginForm.username)) {
		    errors_info.username = '用户名必须包含字母和数字，长度为8至14位';
		  }
		else if(!loginForm.password){
			errors_info.password = '密码不能为空';
		}
		else if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,20}$/.test(loginForm.password)) {
		    errors_info.password = '密码不符合规定，必须由大小写字母、数字或符号组成，长度为8至16位';
		  }
		else if(!loginForm.confirm_password){
			errors_info.confirm_password = '请输入确认密码';
		}
		else if(loginForm.confirm_password != loginForm.password){
			errors_info.confirm_password = '两次密码输入不一致';
		}
		
		else if(!loginForm.phone_number){
			errors_info.phone_number = '手机号不能为空';
		}
		else if (!/^1\d{10}$/.test(loginForm.phone_number)) {
		    errors_info.phone_number = '手机号格式不正确';
		  }
		  
		else if(!loginForm.sms_code){
			errors_info.sms_code = '验证码不能为空';
		}

		else if(!/^\d{6}$/.test(loginForm.sms_code)){
			errors_info.sms_code = '验证码必须为6位数字';
		}
		else{
			verification = true;
		}


	}
	// 忘记密码
	else if(!isLoginActive.value && isForgottenPasswordActive.value && !isChangePasswordVerification.value){
		if (!forgetForm.username){
			errors_info.username = '用户名不能为空';
		}
		else if(!forgetForm.password){
			errors_info.password = '密码不能为空';
		}
		else if(!forgetForm.phone_number){
			errors_info.phone_number = '手机号不能为空';
		}
		else if (!/^1\d{10}$/.test(forgetForm.phone_number)) {
		    errors_info.phone_number = '手机号格式不正确';
		  }

		else if(!forgetForm.sms_code){
			errors_info.sms_code = '验证码不能为空';
		}
		else if(!/^\d{6}$/.test(forgetForm.sms_code)){
			errors_info.sms_code = '验证码必须为6位数字';
		}
		else{
			verification = true;
		}

	}
	// 忘记密码第二界面，验证成功后修改密码
	else if(isChangePasswordVerification.value){
		if(!forgetForm.password){
			errors_info.password = '请输入新密码';
			
		}
		else if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,20}$/.test(forgetForm.password)) {
		    errors_info.password = '新密码不符合规定，必须由大小写字母、数字或符号组成，长度为8至16位';
			
		  }
		else if(!forgetForm.confirm_password){
			errors_info.confirm_password = '请输入确认密码';
			
		}
		else if(forgetForm.confirm_password != forgetForm.password){
			errors_info.confirm_password = '两次密码输入不一致';
		}
		else{
			verification = true;
		}

	}


	if (verification){
	if(isLoginActive.value){
		Login(loginForm)
	}
	
	else if(!isLoginActive.value && !isForgottenPasswordActive.value){
		Register(loginForm)

	}
	
	else if(isForgottenPasswordActive.value && !isChangePasswordVerification.value){
		smsVerify(forgetForm)
	}
	
	else if(isChangePasswordVerification.value){
		changePassword(forgetForm)
	}
	}
	
}


</script>
<style>
.switch-label{
cursor: pointer;
color: blue;
font-size: 18px;
}
.custom-dialog{
	border-radius: 17px;
}
.forgot-label{
	cursor: pointer;
	color: blue;

	text-decoration: underline;
}
.sms_btn:disabled{
	background-color: #ccc;
	cursor: not-allowed;
}
.error-info{
	margin-top: -16px;
	margin-left: 140px;
}

</style>