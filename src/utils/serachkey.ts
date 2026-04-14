// 1. 功能函数 (search-excel.ts)
import fs from 'fs';
import path from 'path';
import ExcelJS from 'exceljs';

export interface FileInfo {
  fileName: string;
  filePath: string;
  fileSize: number;
  modifiedTime: string;
  matchedSheets: string[];
  keyword: string;
  totalSheets: number;
}

export async function searchExcelByKeyword(folderPath: string, keyword: string): Promise<FileInfo[]> {
  const matchingFiles: FileInfo[] = [];

  if (!fs.existsSync(folderPath)) {
    throw new Error(`文件夹路径不存在: ${folderPath}`);
  }

  const excelFiles = getExcelFiles(folderPath);

  for (const filePath of excelFiles) {
    try {
      const fileStat = fs.statSync(filePath);
      const workbook = new ExcelJS.Workbook();
      await workbook.xlsx.readFile(filePath);

      const matchedSheets: string[] = [];

      workbook.eachSheet((worksheet) => {
        const sheetName = worksheet.name;
        let found = false;

        worksheet.eachRow((row) => {
          if (found) return;

          row.eachCell((cell) => {
            if (found) return;

            const cellValue = cell.text || '';
            if (cellValue.toLowerCase().includes(keyword.toLowerCase())) {
              if (!matchedSheets.includes(sheetName)) {
                matchedSheets.push(sheetName);
              }
              found = true;
            }
          });
        });
      });

      if (matchedSheets.length > 0) {
        const fileInfo: FileInfo = {
          fileName: path.basename(filePath),
          filePath: filePath,
          fileSize: fileStat.size,
          modifiedTime: fileStat.mtime.toLocaleString(),
          matchedSheets,
          keyword,
          totalSheets: workbook.worksheets.length
        };
        matchingFiles.push(fileInfo);
      }

    } catch (error) {
      console.warn(`处理文件 ${filePath} 时出错:`, error);
      continue;
    }
  }

  return matchingFiles;
}

function getExcelFiles(folderPath: string): string[] {
  const excelFiles: string[] = [];
  const extensions = ['.xlsx', '.xls', '.xlsm'];

  function traverse(currentPath: string) {
    if (!fs.existsSync(currentPath)) return;

    const items = fs.readdirSync(currentPath);

    for (const item of items) {
      const fullPath = path.join(currentPath, item);
      const stats = fs.statSync(fullPath);

      if (stats.isDirectory()) {
        traverse(fullPath);
      } else if (stats.isFile()) {
        const ext = path.extname(item).toLowerCase();
        if (extensions.includes(ext)) {
          excelFiles.push(fullPath);
        }
      }
    }
  }

  traverse(folderPath);
  return excelFiles;
}