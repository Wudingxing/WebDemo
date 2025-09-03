import {
	createRouter,
	createWebHistory
} from 'vue-router'
import { jwtDecode } from 'jwt-decode'
import { ElMessage } from 'element-plus'

const routes = [{
		path: '/',
		name: 'index',
		component: () => import('../views/HomeView.vue'),

		children: [{
				meta: {
					'name': '主体展示页面'
				},
				path: '/part1',
				name: 'part1',
				component: () => import('../components/Part1.vue')
			},
			{
				meta: {
					'name': 'Part2'
				},
				path: '/part2',
				name: 'part2',
				component: () => import('../components/Part2.vue'),
				// redirect: '/login/read'
			},
			{
				meta: {
					'name': 'Part3'
				},
				path: '/part3',
				name: 'part3',
				component: () => import('../components/Part3.vue')
			},
			{
				meta: {
					'name': 'Part4'
				},
				path: '/part4',
				name: 'part4',
				component: () => import('../components/Part4.vue'),
				redirect: '/register'
			},
			{
				path: '/register',
				name: 'Register',
				component: () => import('../components/Register.vue')
			},
			{
				path: '/login1',
				name: 'Login',
				component: () => import('../components/Login.vue')
			},

			{
				path: '',
				name: 'home',
				component: () => import('../components/home.vue')
			},
			{
				meta:{
					requiresAuth: true
				},
				path: '/personal',
				name: 'personalCenter',
				component: () => import('../components/PersonalCenter.vue')
			},
			{
			  path: '/movie/:id',
			  name: 'movie-detail',
			  component: () => import('../components/MovieDetail.vue'),
			  props: true
			}
		]
	},
	

]

const router = createRouter({
	// history: createWebHashHistory(), // 路由工作模式  带#  对SEO不友好
	history: createWebHistory(),
	routes
})

router.beforeEach((to, from, next) => {
  if (to.matched.some(record => record.meta.requiresAuth)) {
    const isLoggedIn = checkLoggedIn();  
    if (!isLoggedIn) {
		ElMessage({message:'您还未登录或登录认证已过期！请先登录',
		type:'error',
		plain:true,
		})
      router.push({path: '/'})
    } else {
      next();
    }
  } else {
    next();
  }
})

function isTokenExpired(token){
	if (!token) return true;

	const decoded = jwtDecode(token);
	const currentTime = Date.now() / 1000;
	return decoded.exp < currentTime;
}

function checkLoggedIn() {
  // 以 localStorage 为例
  const access_token = localStorage.getItem('access_token');
  const refresh_token = localStorage.getItem('refresh_token');
  
  
  if (access_token && !isTokenExpired(access_token)){
	  return true;
  }
  else if (refresh_token && !isTokenExpired(refresh_token)){
	  return true;
  }
  else {
	  return false;
  }
}

export default router
