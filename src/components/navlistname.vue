<template>
    <div class="navname" >
        {{ name }}
    </div>
</template>

<script setup lang="ts">

defineProps<{ 
    name: string 
}>()

// const isActive = ref(false)

// const handleClick = (navName: string) => {
//     isActive.value = true
//     console.log(`点击了: ${navName}`)
//     // 后续可以在这里添加更多功能
// }
</script>

<style scoped lang="scss">
.navname {
    width: 100%;
    height: 50px;
    line-height: 50px;
    padding: 0;
    transition: background 0.3s ease;
    
    &:hover {
        background-color: #34e282e5;
        cursor: pointer;
    }
    
    &.active {
        background-color: #34e282e5;
    }
}

</style>