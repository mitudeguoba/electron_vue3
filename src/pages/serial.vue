<template>
    <div class="serial">
        <div class="serialbox">
            <div class="serialcontent-1">
                <div class="serialcontent-1-box1">
                    <el-select v-model="serial_value" placeholder="串口选择" class="serial-select" size="large">
                        <el-option
                        class="serial-option"
                        v-for="item in serial_options"
                        :key="item.value"
                        :label="item.label"
                        :serial_value="item.value"
                        style="height: 50px;text-align: center;line-height: 50px;"
                        />
                    </el-select>
                    <el-select v-model="baud_value" placeholder="波特率" class="baud-select" size="large">
                        <el-option
                        class="baud-option"
                        v-for="item in baud_options"
                        :key="item.value"
                        :label="item.label"
                        :value="item.value"
                        :baud-value="item.value" 
                        style="height: 50px;text-align: center;line-height: 50px;"
                        />
                    </el-select>
                </div>
                <div class="serialcontent-1-box2">
                    <el-select v-model="value" placeholder="校验位" class="parity-select" size="large">
                        <el-option
                        class="parity-option"
                        v-for="item in options"
                        :key="item.value"
                        :label="item.label"
                        :value="item.value"
                        style="height: 50px;text-align: center;line-height: 50px;"
                        />
                    </el-select>
                    <el-select v-model="value" placeholder="数据位" class="data-select" size="large">
                        <el-option
                        class="data-option"
                        v-for="item in options"
                        :key="item.value"
                        :label="item.label"
                        :value="item.value"
                        style="height: 50px;text-align: center;line-height: 50px;"
                        />
                    </el-select>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const serial_value = ref<string>('')
const baud_value = ref<number>()
const baud_options = [
    {value: 9600,label: '9600'},
    {value: 19200,label: '19200'},
    {value: 38400,label: '38400'},
    {value: 57600,label: '57600'},
    {value: 115200,label: '115200'},
]
</script>

<style scoped lang="scss">
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}
.serial {
    width: 100%;
    height: 100%;
    margin: 0;
    padding: 0;
    display: flex;
    .serialbox {
        width: 100%;
        height: 30%;
        margin: 0;
        padding: 0;
        display: flex;
        .serialcontent-1 {
            width: 30%;
            height: 100%;
            margin: 0;
            padding: 10px;
            display: flex;
            flex-direction: column;
            .serialcontent-1-box1 {
                width: 100%;
                height: 40px;
                margin: 0;
                padding: 0;
                display: flex;
            }
            .serialcontent-1-box2 {
                margin-top: 10px;
                width: 100%;
                height: 40px;
                padding: 0;
                display: flex;
            }
        }
    }
}
</style>
