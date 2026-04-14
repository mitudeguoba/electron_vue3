<template>
    <div class="serachkey">
        <div class="folderbox">
            <div class="folderpath">
                <el-input placeholder="请输入文件夹路径"  class="folderpath-input" v-model="filenameStore.FilePath" />
            </div>
            <div class="folderbutton">
                <el-button type="primary" plain class="folder-button" @click="handleSelectFolder">选择文件夹</el-button>
            </div>
        </div>
        <div class="search-container">
            <div class="InputBox">
                <el-input placeholder="请输入关键字"  class="search-input" v-model="filenameStore.keyword" @input="filenameStore.updatekeyword" />
            </div>
            <div class="SerachButton" >
                <el-button type="primary" plain class="search-button" @click="handleSearch">搜索</el-button>
            </div> 
            <div class="FormatMenu">
                <el-select v-model="value" placeholder="文件格式" class="search-select" size="large">
                    <el-option
                    class="search-option"
                    v-for="item in options"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                    style="height: 50px;text-align: center;line-height: 50px;"
                    />
                </el-select>
            </div>
        </div>
        <div class="searchresult">
            <div class="searchresultbox">
                <el-table :data="filenameStore.FileList" style="width: 100%" @row-dblclick="handleOpenExcel">
                    <el-table-column type="index" :index="indexMethod" />
                    <el-table-column prop="modifiedTime" label="修改时间"  align="center" />
                    <el-table-column prop="fileName" label="文件名"  align="center" />
                    <el-table-column prop="matchedSheets" label="匹配的Sheet"  align="center" />
                    <el-table-column prop="keyword" label="匹配关键字"  align="center" />
                    <el-table-column prop="fileSize" label="文件大小"  align="center" />
                </el-table>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { openFolderDialog } from '../utils/folderDialog';
// import { FileInfo } from '../utils/serachkey';
import { useFilenameStore } from '../store/filenamestore';
import { openExcelFile } from '../utils/openexcel';
const filenameStore = useFilenameStore();
const value = ref('')
// const keyword = ref('')
// const searchResult = ref<FileInfo[]>([])
const indexMethod = (index: number) => {
    return index + 1;
}
const options = [
  {
    value: 'Option1',
    label: 'Option1',
  },
  {
    value: 'Option2',
    label: 'Option2',
  },
  {
    value: 'Option3',
    label: 'Option3',
  },
]
const selectedPath = ref<string>('');
const handleOpenExcel = (rowData: any) => {
    openExcelFile(rowData.filePath)
    console.log(rowData.filePath) // ✅ 可以访问文件路径
}
const handleSelectFolder = async (): Promise<void> => {
    console.log('选择文件夹');
try {
  const path = await openFolderDialog({
    title: '选择项目目录',
    defaultPath:''
  });
  
  if (typeof path === 'string') {
    selectedPath.value = path;
    filenameStore.updatefilepath(path);
  }
} catch (error) {
    console.error('选择文件夹失败:', error);
}
};

const handleSearch = async (): Promise<void> => {
    console.log('搜索');
    try {
        const result = await window.excelSearch.searchByKeyword(filenameStore.FilePath, filenameStore.keyword);
        filenameStore.updatefilelist(result);
        console.log(filenameStore.FileList);
      } catch (error:any) {
        alert('搜索失败: ' + error.message);
      }
}
</script>

<style scoped lang="scss">
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}
.serachkey {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    .folderbox{
        padding: 20px 10px;
        width: 100%;
        height: 50px;
        display: flex;
        justify-content: space-between;
        .folderpath {
            width: 80%;
            height: 40px;
            .folderpath-input {
                width: 100%;
                height: 100%;
            }
        }
        .folderbutton {
            width: 20%;
            height: 40px;
            .folder-button {
                width: 100%;
                height: 100%;
            }
        }
    }
    .search-container {
        padding: 20px 10px;
        width: 100%;
        height: 50px;
        display: flex;
        justify-content: space-between;
        .InputBox {
            width: 70%;
            height: 40px;
            .search-input {
                width: 100%;
                height: 100%;
            }
        }
        .SerachButton {
            width: 15%;
            height: 40px;
            .search-button {
                width: 100%;
                height: 100%;
            }
        }
        .FormatMenu {
            width: 15%;
            height: 50px;
            display: flex; 
        }
    }
    .searchresult {
        padding: 20px 10px;
        width: 100%;
        display: flex;
        justify-content: space-between;
        overflow: auto;
        .searchresultbox {
            overflow: auto;
            width: 100%;
            scrollbar-width: none;
        }
    }
}
</style>