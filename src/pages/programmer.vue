<template>
    <div class="programmer">
        <div class="HEX_box">
            <div class="HEX_input_box">
            <el-input
                v-model="hexdata"
                placeholder="Please input"
                class="HEX_input"
                @input="Binary_conversion('HEX', hexdata)"
            >
                <template #prepend class="prepend">16进制(HEX)</template>
            </el-input>
            </div>
        </div>
        <div class="DEC_box">
            <div class="DEC_input_box">
            <el-input
                v-model="decdata"
                placeholder="Please input"
                class="DEC_input"
                @input="Binary_conversion('DEC', decdata)"
            >
                <template #prepend class="prepend" >10进制(DEC)</template>
            </el-input>
            </div>
        </div>
        <div class="OCT_box">
            <div class="OCT_input_box">
            <el-input
                v-model="octdata"
                placeholder="Please input"
                class="OCT_input"
                @input="Binary_conversion('OCT', octdata)"
            >
                <template #prepend class="prepend">8进制(OCT)</template>
            </el-input>
            </div>
        </div>
        <div class="BIN_box">
            <div class="BIN_input_box">
            <el-input
                v-model="bindata"
                placeholder="Please input"
                class="BIN_input"
                @input="Binary_conversion('BIN', bindata)"
            >
                <template #prepend class="prepend">2进制(BIN)</template>
            </el-input>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">

import { ref } from 'vue'
const hexdata = ref<string>('')
const decdata = ref<string>('')
const octdata = ref<string>('')
const bindata = ref<string>('')

function Binary_conversion(type: string, data: string | number) {
    let result: string | number = ''
    switch (type) {
        case 'HEX':
            decdata.value = parseInt(data as string, 16).toString(10);
            octdata.value = parseInt(data as string, 16).toString(8);
            bindata.value = parseInt(data as string, 16).toString(2);
            break
        case 'DEC':
            hexdata.value = parseInt(data as string, 10).toString(16);
            octdata.value = parseInt(data as string, 10).toString(8);
            bindata.value = parseInt(data as string, 10).toString(2);
            break
        case 'OCT':
            hexdata.value = parseInt(data as string, 8).toString(16);
            decdata.value = parseInt(data as string, 8).toString(10);
            bindata.value = parseInt(data as string, 8).toString(2);
            break
        case 'BIN':
            hexdata.value = parseInt(data as string, 2).toString(16);
            decdata.value = parseInt(data as string, 2).toString(10);
            octdata.value = parseInt(data as string, 2).toString(8);
            break
        default:
            break
    }
    return result
}


</script>

<style scoped lang="scss">
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}
.programmer {
    width: 100%;
    height: 100%;
    .HEX_box {
        width: 100%;
        height: 50px;
        color: #000;
        display: flex;
        padding: 20px 10px;
        .HEX_input_box {
            width: 100%;
            height: 100%;
            .HEX_input {
                width: 100%;
                height: 40px;
            }
        }
    }
    .DEC_box {
        width: 100%;
        height: 50px;
        color: #000;
        display: flex;
        padding: 20px 10px;
        .DEC_input_box {
            width: 100%;
            height: 100%;
            .DEC_input {
                width: 100%;
                height: 40px;
            }
        }
    }
    .OCT_box {
        width: 100%;
        height: 50px;
        color: #000;
        display: flex;
        padding: 20px 10px;
        .OCT_input_box {
            width: 100%;
            height: 100%;
            .OCT_input {
                width: 100%;
                height: 40px;
            }
        }
    }
    .BIN_box {
        width: 100%;
        height: 50px;
        color: #000;
        display: flex;
        padding: 20px 10px;
        .BIN_input_box {
            width: 100%;
            height: 100%;
            .BIN_input {
                width: 100%;
                height: 40px;
            }
        }
    }
}
</style>