<template>
  <div class="chart_test">
    <div ref="chartRef" class="chart_container"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue';
import * as echarts from 'echarts';

// 图表 DOM 引用
const chartRef = ref(null);
let chartInstance:any = null;

// 响应式数据
const data = ref({
  xAxis: ['1月', '2月', '3月', '4月', '5月', '6月'],
  series: [120, 200, 150, 80, 70, 110]
});

// 初始化图表
const initChart = () => {
  if (chartRef.value) {
    chartInstance = echarts.init(chartRef.value);
    updateChart();
  }
};

// 更新图表数据
const updateChart = () => {
  chartInstance.setOption({
    xAxis: { type: 'category', data: data.value.xAxis },
    yAxis: { type: 'value' },
    series: [{
      data: data.value.series,
      type: 'line',
      smooth: true
    }],
    tooltip: { trigger: 'axis' }
  });
};

// 模拟实时更新（例如每秒更新一次）
let timer:any = null;
const startRealtimeUpdate = () => {
  timer = setInterval(() => {
    // 模拟新数据
    const newValue = Math.floor(Math.random() * 200);
    data.value.series.push(newValue);
    data.value.series.shift(); // 保持数据长度固定，移除数组的第一个元素
    // 触发更新
    updateChart();
  }, 1000);
};

onMounted(() => {
  initChart();
  startRealtimeUpdate();
});

onUnmounted(() => {
  if (timer) clearInterval(timer);
  if (chartInstance) chartInstance.dispose();
});

// 监听数据变化（如果通过其他方式更新 data）
watch(data, () => updateChart(), { deep: true });
</script>

<style scoped lang="scss">
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}
.chart_test {
    width: 100%;
    height: 400px;
    padding: 20px 10px;
    display: flex;
    .chart_container {
        width: 90%;
        height: 80%;
    }
}
</style>
