<template>
	<div v-if="!isSearch">
	<el-button type="info" @click="filterMovie('-score')">按高分排序</el-button>
	<el-button type="success" @click="filterMovie('')">默认排序</el-button>
	<div style="width: 100%;  margin-top:10px; height: 1100px;">
	<el-row :gutter="100" style="display: flex; justify-content:center;">
	    <el-col :span="7" v-for="movie in movies" :key="movie.movie_id">
	      <el-card class="movie-card" style="width: 440px; height: 97%; margin-top: 10px; font-size: 13px;  " @click="goToMovieDetail(movie.movie_id)">
			  <div style="width:40%; float:left; margin-top: -10px;">
				  <img v-lazy="`//images.weserv.nl/?url=${encodeURIComponent(movie.normal_img_url)}&n=-1`"  alt="" width="150" height="230">
			  </div>
			  <div style="width:60%; float:right">
				 <h3>{{ movie.name }}</h3>
				 <p>标签: {{ movie.tags }}</p>
				 <p>评分: {{ movie.score }}</p> 
			  </div>
	        
	      </el-card>

	    </el-col>
	  </el-row>
	</div>
</div>
	<div v-if="isSearch" style="margin-left:80px">
		<div style="width: 100%; margin-top:10px; height: 1000px;">
		<el-row :gutter="100">
		    <el-col :span="7" v-for="movie in search_movies" :key="movie._id">
		      <el-card class="movie-card" style="width: 440px; height: 97%; margin-top: 10px; font-size: 13px;" @click="goToMovieDetail(movie._source.movie_id)">
				  <div style="width:40%; float:left; margin-top: -10px;">
					  <img v-lazy="`//images.weserv.nl/?url=${encodeURIComponent(movie._source.img_url)}&n=-1`"  alt="" width="150" height="230">
				  </div>
				  <div style="width:60%; float:right">
					 <h3>{{ movie._source.name }}</h3>
					 <p>标签: {{ movie._source.tags }}</p>
					 <p>评分: {{ movie._source.score }}</p> 
				  </div>
		        
		      </el-card>
	
		    </el-col>
			
		  </el-row>
		  <span v-if="!isFoundResult" style="align-items: center; justify-content: center; display: flex; color: white;">找不到相关电影</span>
		</div>
	</div>

	  <el-pagination
	    @size-change="handleSizeChange"
	    @current-change="handleCurrentChange"
	    :current-page="currentPage"
	    :page-size="12"
	    layout="total, prev, pager, next, jumper"
	    :total="totalMoviesCount"
		style=" display: flex; justify-content:center; margin-top:-40px;"
		v-if="isFoundResult"
		>
	  </el-pagination>


	  
</template>

<script setup>
import axios from 'axios'
import { ElMessage } from 'element-plus'
import {userStore} from '../store/index.js'
import { reactive, ref, watch, toRefs, defineEmits, addEventListener, onMounted, computed} from 'vue'
import http from '../api/index.js'

import { useRoute, useRouter } from 'vue-router'

const store = userStore()
const router = useRouter();
const route = useRoute();
const order = ref();
const movies = ref([]);
const search_movies = ref([]);
const currentPage = ref(route.query.page);
const totalMoviesCount = ref(0);
const isSearch = ref(false)
const isFoundResult = ref(true)

const currentPageMovies = computed(() => {
  let start = (currentPage.value - 1) * 12;
  let moviesToShow = movies.value.slice(start, start + 12);
  console.log(currentPage.value)
  console.log(moviesToShow); // 检查当前页的电影内容
  return moviesToShow;
});

async function fetchMovies(page) {

		try {
				const response = await http.get('/search/movies/',{
					params: {page: page, order: order.value}
				});
				if(response.data.results.data && response.data.results){
				movies.value = response.data.results.data
				totalMoviesCount.value = response.data.results.movies_num
				console.log(movies.value)
			  } 
				else{
					console.log("没有获取到电影数据")
					
				}
			  }
			  catch (error) {
				console.log(error)
				}
			if (page < Math.ceil(totalMoviesCount.value / 12)) {
					preloadImages(page + 1);
				}		  
    }

function goToMovieDetail(movieId){
  router.push({ name: 'movie-detail', params: { id: movieId } })
}

	
function preloadImages(nextPage) {
    const imgUrls = movies.value.map(movie => movie.normal_img_url);
    imgUrls.forEach(url => {
        const img = new Image();
        img.src = url; // 浏览器会缓存这些图片
    });
}	
	
async function searchMovies(page, search_str) {
  try {
    const response = await http.get('/search/s/', {
      params: { page: page, q: search_str }
    });
    if (response.data && response.status === 200) {
      isFoundResult.value = true;
      search_movies.value = response.data.data;
      totalMoviesCount.value = search_movies.value.length;
    } else {
      isFoundResult.value = false;
      search_movies.value = [];
      totalMoviesCount.value = 0;
    }
  } catch (error) {
    console.log(error);
    isFoundResult.value = false;
    search_movies.value = [];
    totalMoviesCount.value = 0;
  }
}
	
	
function handleCurrentChange(val) {
  if (isSearch.value) {
    router.push({
      path: '/',
      query: {
        search: route.query.search,
        page: val
      }
    });
  } else {
    router.push({
      path: '/',
      query: {
        page: val
      }
    });
  }
}

function handleSizeChange(val) {
      console.log(`每页 ${val} 个`);
    }
	
function filterMovie(value) {
  if (value === "-score") {
    order.value = "-score";
    router.push({
      path: '/',
      query: {
        order: "-score",
        page: currentPage.value
      }
    });
  } else {
    order.value = null;
    router.push({
      path: '/',
      query: {
        page: currentPage.value
      }
    });
  }
}

watch(
  () => currentPage.value,
  (newVal, oldVal) => {
      fetchMovies(newVal)
	  router.push({ name: 'home', query: { page: newVal } });
  }
);

watch(
  () => order.value,
  (newVal, oldVal) => {

	  fetchMovies(currentPage.value)
	  router.push({ name: 'home', query: { page: currentPage.value, order: newVal } });
  }
);

watch(route, (to, from) => {
  if (to.query.page !== from.query.page) {
    currentPage.value = to.query.page || 1;
  }
});

watch(() => route.query, (newQuery) => {
  if (newQuery.search) {
    isSearch.value = true;
    searchMovies(newQuery.page || 1, newQuery.search);
  } else {
    isSearch.value = false;
    fetchMovies(newQuery.page || 1);
  }
}, { immediate: true });
	
onMounted(() =>{
	if (route.query.search) {
	    isSearch.value = true;
	    searchMovies(1, route.query.search);
	  } else {
	    isSearch.value = false;
	    fetchMovies(currentPage.value);
	  }
})

</script>

<style>
.movie-card {
  cursor: pointer;
  transition: transform 0.3s;
}
.movie-card:hover {
  transform: scale(1.08);
}	
	
</style>