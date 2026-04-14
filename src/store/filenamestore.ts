import { defineStore } from 'pinia'
import { FileInfo } from '../utils/serachkey'
export const useFilenameStore = defineStore('filename', {
  state: () => ({
    FileList: [] as FileInfo[],
    keyword: '',
    FilePath: '',
  }),
  actions: {
    updatefilelist(fileList: FileInfo[]) {
      this.FileList = fileList
    },
    updatekeyword(keyword: string) {
      this.keyword = keyword
    },  
    updatefilepath(filepath: string) {
      this.FilePath = filepath
    }
  }
})