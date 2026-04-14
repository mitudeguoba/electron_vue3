// src/utils/folderDialog.ts
export interface FolderDialogOptions {
  defaultPath?: string;
  title?: string;
  multiSelections?: boolean;
}

/**
 * 打开文件夹选择对话框
 * @param options - 对话框选项
 * @returns 文件夹路径（单选返回字符串，多选返回数组）
 */
export const openFolderDialog = async (
  options: FolderDialogOptions = {}
): Promise<string | string[] | null> => {
  try {
    const { 
      defaultPath = '',  // 三个都是定义的默认值
      title = '选择文件夹', 
      multiSelections = false 
    } = options;
    
    const folderPaths = await window.electronAPI.openFolderDialog({
      defaultPath,
      title,
      multiSelections
    });
    
    if (!folderPaths || folderPaths.length === 0) {
      return null;
    }
    
    return multiSelections ? folderPaths : folderPaths[0];
  } catch (error) {
    console.error('打开文件夹对话框失败:', error);
    return null;
  }
};
