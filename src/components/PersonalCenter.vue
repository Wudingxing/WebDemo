<template>
	<div v-if="info_form.loading" style="text-align: center;" >
		<span  style="color:white;">{{info_form.data}}</span>
	</div>
</template>

<script setup>
import axios from 'axios'
import { ElMessage } from 'element-plus'
import {userStore} from '../store/index.js'
import { reactive, ref, watch, toRefs, defineEmits, addEventListener, onMounted, computed} from 'vue'
import http from '../api/index.js'
import router from '../router/index.js'

const store = userStore();
const info_form = ref({
	loading: true,
	data: null,
})





watch(() => {
  if (store.isShowPersonal) {
    getPersonalInfo().then(data => {
      info_form.value.data = data.message;
      store.hidePersonal(); 
	  
    });
  }
});

async function getPersonalInfo(){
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
		else if(response.status != 401){
			ElMessage({message: `${response.status}  ${response.message}`,
			type:'error',
			plain:true,
			})
			return {'message': 'error'}
		}
	} catch (error){
		let error_message = error.response ? error.response.data : error.message;
		ElMessage({message: error_message,
		type:'error',
		plain:true,
		})
		return {'message': error}
	}
}


</script>

<style>
</style>