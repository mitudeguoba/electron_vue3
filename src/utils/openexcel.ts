// src/utils/openExcel.ts
export async function openExcelFile(filePath: string): Promise<boolean> {
  try {
    // 验证文件路径
    if (!filePath || !filePath.trim()) {
      throw new Error('文件路径不能为空');
    }
    
    // 验证文件扩展名
    const excelExtensions = ['.xlsx', '.xls', '.xlsm', '.xlsb', '.csv'];
    const extension = filePath.toLowerCase().slice(filePath.lastIndexOf('.'));
    
    if (!excelExtensions.includes(extension)) {
      throw new Error(`不支持的文件类型: ${extension}`);
    }
    // 打开文件
    const result = await window.excelOpen.openExcelWithDefaultApp(filePath);
    
    if (result.success) {
      return true;
    } else {
      throw new Error(result.error || '打开文件失败');
    }
  } catch (error) {
    console.error('打开Excel文件错误:', error);
    throw error;
  }
}