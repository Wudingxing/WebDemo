<template>
	<div style="width: 100%; margin-top:10px; height: 930px; display: flex; justify-content:center;">
		<el-card style="width: 50%; height: 97%; margin-top: 10px; background: rgba(255, 255, 255, 0.247)">
			<div style="display: flex; justify-content: space-between; align-items: center;">
				<span style="height:100px;font-size: 40px; color: black;">{{movieInfo.name}}&nbsp;&nbsp;{{movieInfo.original_title}}</span>
				<span style="height:80px;font-size: 20px; color: black; margin-right: 30px;">
					评分&nbsp;&nbsp;{{ movieInfo.score || '暂无' }}				<StarRating :rating="movieInfo.starCount" />
				</span>
			</div>
			
			<div style="width:40%; float:left; display:flex; justify-content:space-between;">
				<img 
					:src="getProxyUrl(movieInfo.large_img_url)" 
					alt="电影海报" 
					width="500" 
					height="730"
					style="object-fit: cover;"
				>
			</div>
			
			<div style="width:53%; float:right;height: 700px">
				<el-descriptions
					class="movie_card"
					border
					:column="1"
					direction="horizontal"
					style="float: left; width: 100%; "
					
				>
					<el-descriptions-item label="导演" width="50px">
						<el-tag v-for="(director, index) in movieInfo.directors" :key="director.id">
							{{ director.name }}{{ index < movieInfo.directors.length - 1 ? '、' : '' }}
						</el-tag>
					</el-descriptions-item>
					
					<el-descriptions-item label="主演">
						<el-tag 
							v-for="actor in movieInfo.mainActors" 
							:key="actor.id"
							size="normal" 
							style="margin-right: 10px;"
						>
							<span>{{ actor.name }}</span>
<!-- 							<span v-if="actor.character && actor.character !== '未知角色'">
								(饰 {{ actor.character }})
							</span> -->
						</el-tag>
					</el-descriptions-item>
					
					<el-descriptions-item label="上映日期">
						{{ movieInfo.release_date }}
					</el-descriptions-item>
					
					<el-descriptions-item label="制片国家/地区" >
						<span v-for="country in movieInfo.from_country">
							{{ country }}
						</span>
					</el-descriptions-item>
					
					<el-descriptions-item label="语言" >
						<span v-for="language in movieInfo.languages">
							{{ language }}
						</span>
					</el-descriptions-item>
					
					<el-descriptions-item label="类型">
						<el-tag 
							v-for="tag in movieInfo.tags" 
							:key="tag"
							size="large" 
							style="margin-right: 10px;"
						>
							{{ tag }}
						</el-tag>
					</el-descriptions-item>
					
					<el-descriptions-item label="时长">
						{{ movieInfo.duration || '未知' }}
					</el-descriptions-item>
					
					<el-descriptions-item label="相关获奖">
						<el-tag 
							v-for="award in movieInfo.awards" 
							:key="award"
							size="large" 
							style="margin-right: 10px;"
						>
							{{ award }}
						</el-tag>
					</el-descriptions-item>
				</el-descriptions>
			</div>
		</el-card>
		</div>
		
		<!-- 剧情简介部分 -->
		<div class="secondary-title">
			<el-row justify="center">
				<el-col :span="12">
					<el-tag type="primary" effect="dark" class="secondary-title-tag">
						剧情简介
					</el-tag>
				</el-col>
			</el-row>
		</div>
		<div style="width: 100%; margin-top:10px; min-height: 150px; display: flex; justify-content:center;">
			<div style="background: rgba(255, 255, 255, 0.247); height: 150px; width: 49%; color:white; font-size: 18px; padding: 10px; overflow-y: auto;">
				{{ movieInfo.description || '暂无简介' }}
			</div>
		</div>
		
		<!-- 演职员表部分 -->
		<div class="secondary-title">
			<el-row justify="center">
				<el-col :span="12">
					<el-tag type="primary" effect="dark" class="secondary-title-tag">
						演职员表
					</el-tag>
				</el-col>
			</el-row>
		</div>
		<div style="width: 100%; margin-top:10px; height: 350px; display: flex; justify-content:center;" >
			<div style="background: rgba(255, 255, 255, 0.247); height: 240px; width: 49%; color:white; padding: 10px;  overflow-x: auto;">
				<el-row>
					<!-- 导演卡片 -->
					<el-col :span="4" v-for="director in movieInfo.directors" :key="director.id">
						<el-card style="position: relative; padding-bottom: 15px; width: 100%; background: none; flex-direction: column;" shadow="never">
							<img 
								:src="getProxyUrl(director.avatar.normal)" 
								alt="导演照片"
								style="width: 100%; height: 180px; object-fit: cover;"
							>
							<span class="fixed-below">导演：{{ director.name }}</span>
						</el-card>
					</el-col>
					
					<!-- 演员卡片 -->
					<el-col :span="4" v-for="actor in movieInfo.mainActors" :key="actor.id">
						<el-card style="position: relative; padding-bottom: 15px; width: 100%; background: none; flex-direction: column;" shadow="never">
							<img 
								class="thumbnail"
								:src="getProxyUrl(actor.img_url)" 
								alt="演员照片"
								style="width: 100%; height: 180px; object-fit: cover;"
								@click="openDialog(actor.large_url)"
							>
							<span class="fixed-below">
								{{ actor.name }}
								<span v-if="actor.character && actor.character !== '未知角色'">
									<!-- (饰 {{ actor.character }}) -->
								</span>
							</span>
						</el-card>
						<el-dialog 
							  class="transparent-dialog"
						      v-model="dialogVisible" 
						      :title="dialogTitle"
						      width="auto"
						      top="5vh"
						      @close="dialogVisible = false"
						    >
						      <div class="image-preview">
						        <img :src="getProxyUrl(currentImageUrl)" class="preview-image" alt="大图预览">
						      </div>
						    </el-dialog>
					</el-col>
				</el-row>
			</div>
		</div>
		
		
		<!-- 精彩剧照部分 -->
		<div class="secondary-title">
			<el-row justify="center" style="margin-top: 10px;">
				<el-col :span="12">
					<el-tag type="primary" effect="dark" class="secondary-title-tag">
						精彩剧照
					</el-tag>
				</el-col>
			</el-row>
		</div>
		<div style="width: 100%; margin-top:10px; height: 200px; display: flex; justify-content:center;">
			<div style="background: rgba(255, 255, 255, 0.247); min-height: 200px; width: 50%; display: flex; overflow-x: auto;">
				<img 
					v-for="photo in movieInfo.photos" 
					:key="photo.id"
					:src="getProxyUrl(photo.url)" 
					:alt="photo.caption || '电影剧照'"
					style="height: 180px; margin: 0 5px; object-fit: contain;"
				>
			</div>
		</div>
		
	<div class="secondary-title">
		<el-row justify="center" style="margin-top: 10px;">
		<el-col :span="12">
		<el-tag
		      type="primary"
		      effect="dark"
			  class="secondary-title-tag"
		    >评论区		
			</el-tag>
			</el-col>
		</el-row>	
	</div >
	<div style="width: 100%;   margin-top:10px; height: 200px; display: flex; justify-content:center;">
		<div style="background: rgba(255, 255, 255, 0.247); height: 150px; width: 50%;">
			
			</div>
		</div>
	
	
</template>

<script setup>
import StarRating from './StarRating.vue';
import { ElMessage } from 'element-plus'
import { ComponentSize } from 'element-plus'
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import axios from 'axios'
import http from '../api/index.js'

const dialogVisible = ref(false);
const currentImageUrl = ref('');
const dialogTitle = ref('');
const route = useRoute()
const movieInfo = ref({
	name: '',
	score: '',
	description: '',
	directors: [],
	mainActors: [],
	tags: [],
	awards: [],
	photos: [],
	languages:[],
	release_date: '',
	original_title: ''
})
const loading = ref(true)

const formatDate = (dateString) => {
  if (!dateString) return '未知'
  const date = new Date(dateString)
  return date.toLocaleDateString()
}

const openDialog = (imageUrl) => {
  currentImageUrl.value = imageUrl;
  dialogVisible.value = true;
};

const fetchMovieDetail = async () => {
  try {
    loading.value = true
    const response = await http.get(`/search/movies/${route.params.id}/`)
    const apiData = response.data
	console.log("get api data")
	console.log(apiData)
    // 处理导演信息
    // const directors = apiData.crew
    //   ?.filter(member => member.role === 'director')
    //   ?.map(member => ({
    //     id: member.person?.id,
    //     name: member.person?.name || '未知导演',
    //     img_url: member.person?.img_url
    //   })) || []

    // 处理主演信息
    
	

	
	// 补充API信息
	const response2 = await axios.get(`https://douban.8610000.xyz/data/${route.params.id}.json`)
	const extraInfo = response2.data
	console.log("EXTRA")
	console.log(extraInfo)
	
	const apiActors = apiData.crew
	  ?.filter(member => member.role === 'actor').map(actor => ({
	  id: actor.person?.id,
	  name: actor.person?.name || '未知演员',
	  character: actor.person?.character || '未知角色',
	  img_url: actor.person?.img_url
	}))
	const extraDataActors = extraInfo.actors
	    ?.filter(member => {
	        const roles = member.roles || [];
	        return roles.includes('演员') || roles.includes('actor');
	    })
	    ?.map(actor => ({
	        id: actor.id,
	        name: actor.name || '未知演员',
	        character: actor.character || '未知角色',
	        img_url: actor.avatar?.normal,
			large_url: actor.avatar?.large
	    })) || [];
	
	const mainActors = 
	    (apiActors?.length > 0 ? apiActors : null) ||
	    (extraDataActors?.length > 0 ? extraDataActors : null) ||
	    [];
	
    movieInfo.value = {
      ...apiData,
      directors: extraInfo.directors ,
      mainActors: mainActors,
	  from_country: extraInfo.countries?.length > 0 ? extraInfo.countries : "未知区域",
      tags: (apiData.movie_tags?.length > 0 ? apiData.movie_tags.map(tag => tag.name) : null) || (apiData.tags?.length > 0 ? apiData.tags : null) || extraInfo.genres,
      awards: apiData.awards?.map(award => award.name) || [],
	  description: extraInfo.intro,
	  release_date: extraInfo.pubdate[0],
	  original_title: extraInfo.original_title,
	  languages: extraInfo.languages,
	  duration: extraInfo.durations[0],
	  starCount:extraInfo.rating.star_count
    }
	console.log(movieInfo.value)

  } catch (error) {
    console.error('获取电影详情失败:', error)
    ElMessage.error('加载电影详情失败')
  } finally {
    loading.value = false
  }
}

const getProxyUrl = (url) => {
  // 添加空值检查
  if (!url) return '/default-movie.jpg' // 返回默认图片路径
  
  try {
    // 处理豆瓣图片
    if (url.includes('doubanio.com')) {
      return `https://images.weserv.nl/?url=${encodeURIComponent(
        url.replace(/^https?:\/\//, '')
      )}`
    }
    return url
  } catch (error) {
    console.error('图片URL处理失败:', error)
    return '/default-movie.jpg'
  }
}

onMounted(() => {
  fetchMovieDetail()
})


</script>

<style>
.el-descriptions__body .el-descriptions__table.is-bordered .el-descriptions__cell {
  height: 90px;
  font-size: 18px;
}


.movie_card{
	border-radius: 20px;
	  overflow: hidden;
	  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.thumbnail {
  cursor: pointer;
}


.thumbnail:hover {
  transform: scale(1.05);
}

.transparent-dialog .el-dialog {
  background: transparent !important;

  box-shadow: none !important;
  margin: 0 !important;
  width: auto !important;
  max-width: none !important;
}






.image-preview {
	background: rgba(255, 255, 255, 0.247); /* 关键：背景透明 */
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
}

.fixed-below{
	position: absolute;
	  bottom: 0;
	  left: 50%;
	  transform: translateX(-50%);
	  text-align:center;
	  color: white;
	  width: 180px;
}
.el-card{
	border:None
}
.el-tag {
  --el-tag-font-size: 14px;
}

.secondary-title-tag{
	width: 130px;
	height: 35px; 
	font-size: 22px;
	margin-top: 20px;
}
.secondary-title{
	width: 100%; 
	
}

</style>