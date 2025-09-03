import jwtDecode from 'jwt-decode';
import { defineStore } from 'pinia'
import axios from 'axios';
import {ElMessage } from 'element-plus';
import router from '../router/index.js';
import http from '../api/index.js';


// 类似于mysql的一个库，存放数据

export const userStore = defineStore("userStore",{
	actions:{
		setUser(username){
			this.username = username
		},
		
		async logout() {
			console.log(localStorage.getItem("refresh_token"))
		      try {
				const token = localStorage.getItem("refresh_token");
		        const response = await http.post('/api/token/logout/', 
				{
					refresh: token
		        }, )
				if (response.status === 200){
				localStorage.removeItem('access_token');
				localStorage.removeItem('refresh_token');
		        ElMessage({message:'账户已注销',
		        type:'success',
		        plain:true,
		        })}				
				else if (response.status === 401){
					localStorage.removeItem('access_token');
					localStorage.removeItem('refresh_token');
					ElMessage({message: '身份认证已过期，请重新登录 from store',
					type:'error',
					plain:true,
					})
				}
				
				else {
					ElMessage({message: response.data,
					type:'error',
					plain:true,
					})
				}
				window.location.reload();

		      } catch (error) {
		        this.message = error.response ? error.response.data : error.message;
		        console.error(error);
				ElMessage({message: this.message,
				type:'error',
				plain:true,
				})
				
		      }
		    },
			
		async getPersonal(){
				try {
					
					const response = await http.post('/login/personal/', {},
					{
						headers: {
						        'Authorization': `Bearer ${localStorage.getItem('access_token')}`
						      }
					})
					if (response.status === 200){
						return {'message': response.data.message}
						
					}
					else {
						ElMessage({message: `${response.status}  ${response.message}`,
						type:'error',
						plain:true,
						})
					}
					
					
				} catch (error){
					this.message = error.response ? error.response.data : error.message;
					console.error(error);
					ElMessage({message: this.message,
					type:'error',
					plain:true,
					})
				}
				
		},
			isTokenExpired(token){
				try{
					const decoded = jwtDecode(token);
					return decoded.exp < Date.now() / 1000;
				} catch (error) {
					return true; // 如果token无法解码，假设它已过期
				}
			},
			
			showPersonal(){
				this.isShowPersonal = true;
			    localStorage.setItem('isShowPersonal', 'true');
			},
			hidePersonal() {
			      this.isShowPersonal = false;
			      localStorage.setItem('isShowPersonal', 'false');
			    }

		},

	getters:{
		getUsername(){
			return this.username
		},

	},

	state(){
		return {
			username:'',
			password: '',
			isShowPersonal: false,
			search_str: '',
		}
	}
})