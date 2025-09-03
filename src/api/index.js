import axios from 'axios';
import router from '../router/index.js';
import {ElMessage} from 'element-plus';
import {jwtDecode} from 'jwt-decode';


const baseURL = 'http://localhost:8000';

const http = axios.create({
	baseURL: baseURL,
	validateStatus: function(status) {
		return true;
	},
});

async function refreshToken(){

	const token = localStorage.getItem("refresh_token");

	await axios.post('http://localhost:8000/api/token/refresh/', 
	{
		refresh: token
	}, ).then((res) => {
	if (res.status === 200) {
	    localStorage.setItem('access_token', res.data.access);
		console.log(res.data.access)

}
	if(res.status === 401){
		console.log('refresh token已过期，删除处理');
		localStorage.removeItem('access_token');
		localStorage.removeItem('refresh_token');
	}
	else{
		console.error(res)
		console.error('未知错误')
	}
	
	})


}

function isTokenExpired(token){
				try{
					const decoded = jwtDecode(token);
					return decoded.exp < Date.now() / 1000;
				} catch (error) {
					return true; // 如果token无法解码，假设它已过期
					console.error(error)
				}
			}

// 通过axios的请求拦截器，处理后端接口请求的权限问题
// 添加请求拦截器
http.interceptors.request.use(async function(config) {
	const access_token = localStorage.getItem('access_token');
	const refresh_token = localStorage.getItem('refresh_token');


	if (access_token && !isTokenExpired(access_token)) {
			config.headers['Authorization'] = `Bearer ${access_token}`;
		}
	else if(!access_token && !refresh_token){
		console.log('还未登录，没有token')
	}
	else if (isTokenExpired(access_token) && !isTokenExpired(refresh_token)){

		await refreshToken();
		const new_token = localStorage.getItem('access_token')
		config.headers['Authorization'] = `Bearer ${new_token}`;

	}
	else if(isTokenExpired(refresh_token)){
		console.error('refresh token已过期，删除token')
		localStorage.removeItem('access_token');
		localStorage.removeItem('refresh_token')
	}
	
	return config;
});

// 响应拦截器
http.interceptors.response.use(response => {
    if (response.status === 200 || response.status === 201 || response.status === 204) return response;
    else if (response.status === 401) {

        ElMessage({message: '身份认证已过期，请重新登录 from response',
        type:'error',
        plain:true,
        })
		
    }
    return response;
	
	});



export default http;