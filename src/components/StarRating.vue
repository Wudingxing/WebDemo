<template>
  <div class="star-rating">
    <!-- 循环5次，显示5颗星 -->
    <span v-for="index in 5" :key="index" class="star">
      <!-- 显示满星或空星 -->
      <img 
        :src="getStarImage(index)" 
        :alt="`Star ${index}`"
        class="star-image"
      >
    </span>
    <!-- 可选：显示评分数值 -->
    <span class="rating-text" v-if="showRating">{{ rating.toFixed(1) }}</span>
  </div>
</template>

<script>
export default {
  props: {
    rating: {
      type: Number,
      required: true,
      validator: value => value >= 0 && value <= 5
    },
    showRating: {
      type: Boolean,
      default: false
    }
  },
  computed: {
    // 四舍五入后的整数评分
    roundedRating() {
      return Math.round(this.rating * 2) / 2; // 保留0.5精度
    }
  },
  methods: {
    getStarImage(index) {
      // 4.7 => 5星，4.2 => 4星
      if (index <= this.roundedRating) {
        return require('../assets/images/star.png'); // 满星
      } else {
        return require('../assets/images/empty_star.png'); // 空星
      }
    }
  }
}
</script>

<style scoped>
.star-rating {
  display: flex;
  align-items: center;
}

.star {
  margin-right: 2px;
}

.star-image {
  width: 20px;
  height: 20px;
}

.rating-text {
  margin-left: 5px;
  font-size: 14px;
  color: #666;
}
</style>