<template>
  <div class="home">
    <div class="leftnav">
        <!-- <Navlistname v-for="item in navItems"
        :key="item.id"
        :name="item.name"
        :class="{'active': item.id === activeId}"
        @click="() => handleClick(item.id)"
        /> -->
        <RouterLink v-for="item in navItems" :key="item.id" :to="item.path" active-class="active" class="navname">{{ item.name }}</RouterLink>  
    </div>
    <div class="rightnav">
        <RouterView />
    </div>
  </div>
</template>


<script setup lang="ts">
import { ref } from 'vue'
const navItems = ref([
  { id: "dsadf3201xyt1", name: '首页' , path:"/search"},
  { id: "dsadf3201xyt2", name: '路由1', path:"/searchkey" },
  { id: "dsadf3201xyt3", name: '路由2', path:"/serial" },
  { id: "dsadf3201xyt4", name: '路由3', path:"/programmer" },
  { id: "dsadf3201xyt5", name: '路由4', path:"/chart" },
  { id: "dsadf3201xyt6", name: '路由5', path:"/image3d" },
])
</script>
<style scoped lang="scss">
* {
    margin: 0;
    padding: 0;
  }
.home {
  width: 100vw;    
  height: 100vh;
  display: flex;
  margin: 0;
  padding: 0;
  overflow: hidden;
  justify-content: space-between;
  .leftnav {
    width: 25%;
    height: 100%;
    background-color: #f5f5f5;
    display: flex;
    flex-direction: column;
    .navname {
        width: 100%;
        height: 50px;
        line-height: 50px;
        padding: 0;
        color: #000;
        &:hover {
            background-color: #34e282e5;
            cursor: pointer;
        }
        &.active {
            background-color: #34e282e5;
        }
    }
  }
  .rightnav {
    width: 75%;
    height: 100%;
    background-color: #e7eeedc4;
  }
}

</style>
