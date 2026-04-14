<template>
  <div class="carousel-container">
    <div class="carousel-track" :style="trackStyle">
      <!-- 循环渲染所有图片 -->
      <div
        v-for="(img, index) in images"
        :key="index"
        class="carousel-item"
        :style="getItemStyle(index)"
        @click="selectImage(index)"
      >
        <img :src="img" :alt="'Image ' + index" />
      </div>
    </div>
    <!-- 控制按钮 -->
    <div class="controls">
      <button @click="prev">上一张</button>
      <button @click="next">下一张</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';

// 图片数组
const images = [
  'https://picsum.photos/300/200?random=1',
  'https://picsum.photos/300/200?random=2',
  'https://picsum.photos/300/200?random=3',
  'https://picsum.photos/300/200?random=4',
  'https://picsum.photos/300/200?random=5',
];

// 当前激活的图片索引
const currentIndex = ref(0);
// 图片总数
const total = images.length;
// 每张图片的旋转角度（Y轴）
const angleStep = 360 / total;

// 计算轨道的旋转角度
const trackStyle = computed(() => {
  const rotateY = currentIndex.value * angleStep;
  return {
    transform: `rotateY(${rotateY}deg)`,
  };
});

// 计算每张图片的样式
const getItemStyle = (index: number) => {
  const rotateY = index * angleStep;
  return {
    transform: `rotateY(${rotateY}deg) translateZ(300px)`, // 400px 是半径
  };
};

// 切换到下一张
const next = () => {
  currentIndex.value = (currentIndex.value + 1) % total;
};

// 切换到上一张
const prev = () => {
  currentIndex.value = (currentIndex.value - 1 + total) % total;
};

// 点击图片直接切换
const selectImage = (index: number) => {
  currentIndex.value = index;
};
</script>

<style scoped>
.carousel-container {
  width: 100%;
  height: 400px;
  perspective: 1200px; /* 3D透视效果 */
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: relative;
}

.carousel-track {
  width: 300px;
  height: 200px;
  position: relative;
  transform-style: preserve-3d; /* 保持3D变换 */
  transition: transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.carousel-item {
  position: absolute;
  width: 300px;
  height: 200px;
  top: 0;
  left: 0;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
  transform-style: preserve-3d;
  transition: transform 0.8s ease;
}

.carousel-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 10px;
}

.controls {
  margin-top: 30px;
  text-align: center;
}

.controls button {
  margin: 0 10px;
  padding: 10px 20px;
  font-size: 16px;
  cursor: pointer;
  border: none;
  background-color: #3498db;
  color: white;
  border-radius: 5px;
  transition: background 0.3s;
}

.controls button:hover {
  background-color: #2980b9;
}
</style>