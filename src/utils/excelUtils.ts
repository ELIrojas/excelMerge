
import * as XLSX from 'xlsx';
import type { ExcelFile, MergeResult } from '../types';


export const readExcelFile = (file: File): Promise<ExcelFile> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const data = e.target?.result;
        const workbook = XLSX.read(data, { type: 'binary' });
        const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
        const jsonData = XLSX.utils.sheet_to_json(firstSheet) as Record<string, any>[];
        
        const columns = jsonData.length > 0 ? Object.keys(jsonData[0] as object) : [];
        
        resolve({
          id: Math.random().toString(36).substr(2, 9),
          name: file.name,
          data: jsonData,
          columns
        });
      } catch (error) {
        reject(error);
      }
    };
    
    reader.onerror = () => reject(new Error('Error al leer el archivo'));
    reader.readAsBinaryString(file);
  });
};


export const stackFiles = (files: ExcelFile[]): MergeResult => {
  const allColumns = new Set<string>();
  const stackedData: Record<string, any>[] = [];
  
  files.forEach(file => {
    file.columns.forEach(col => allColumns.add(col));
  });
  
  const orderedColumns = Array.from(allColumns);
  
  files.forEach(file => {
    file.data.forEach(row => {
      const normalizedRow: Record<string, any> = {};
      orderedColumns.forEach(col => {
        normalizedRow[col] = row[col] !== undefined ? row[col] : '';
      });
      stackedData.push(normalizedRow);
    });
  });
  
  return {
    data: stackedData,
    columns: orderedColumns,
    stats: {
      totalRows: stackedData.length,
      duplicatesRemoved: 0,
      filesProcessed: files.length
    }
  };
};


export const mergeWithKey = (files: ExcelFile[], keyColumn: string): MergeResult => {
  if (files.length === 0) {
    return {
      data: [],
      columns: [],
      stats: { totalRows: 0, duplicatesRemoved: 0, filesProcessed: 0 }
    };
  }

  // Recopilar todas las columnas únicas (sin duplicados)
  const columnSet = new Set<string>();
  columnSet.add(keyColumn); // La columna clave va primero
  
  files.forEach(file => {
    file.columns.forEach(col => {
      if (col !== keyColumn) {
        columnSet.add(col);
      }
    });
  });
  
  const orderedColumns = [keyColumn, ...Array.from(columnSet).filter(c => c !== keyColumn)];

  // Crear un mapa con todos los valores únicos de la columna clave
  const allKeys = new Set<string>();
  files.forEach(file => {
    file.data.forEach(row => {
      const keyValue = row[keyColumn];
      if (keyValue !== undefined && keyValue !== null && keyValue !== '') {
        allKeys.add(String(keyValue).trim());
      }
    });
  });

  // Para cada valor de clave, fusionar los datos de todos los archivos
  const mergedData: Record<string, any>[] = [];
  let duplicatesCount = 0;

  allKeys.forEach(keyValue => {
    const mergedRow: Record<string, any> = {};
    mergedRow[keyColumn] = keyValue;
    
    let foundCount = 0;
    
    files.forEach(file => {
      const matchingRows = file.data.filter(row => 
        String(row[keyColumn]).trim() === keyValue
      );
      
      matchingRows.forEach(row => {
        foundCount++;
        Object.keys(row).forEach(col => {
          if (col !== keyColumn && row[col] !== undefined && row[col] !== null && row[col] !== '') {
            if (mergedRow[col] === undefined || mergedRow[col] === '') {
              mergedRow[col] = row[col];
            }
          }
        });
      });
    });
    
    if (foundCount > 1) {
      duplicatesCount += (foundCount - 1);
    }
    
    mergedData.push(mergedRow);
  });

  const finalData = mergedData.map(row => {
    const completeRow: Record<string, any> = {};
    orderedColumns.forEach(col => {
      completeRow[col] = row[col] !== undefined ? row[col] : 'sin informción';
    });
    return completeRow;
  });

  return {
    data: finalData,
    columns: orderedColumns,
    stats: {
      totalRows: finalData.length,
      duplicatesRemoved: duplicatesCount,
      filesProcessed: files.length
    }
  };
};

/**
 * Exporta datos a un archivo Excel
 */
export const exportToExcel = (
  data: Record<string, any>[], 
  columns: string[], 
  filename: string = 'merged.xlsx'
): void => {
  const orderedData = data.map(row => {
    const orderedRow: Record<string, any> = {};
    columns.forEach(col => {
      orderedRow[col] = row[col];
    });
    return orderedRow;
  });
  
  const worksheet = XLSX.utils.json_to_sheet(orderedData, { header: columns });
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Merged Data');
  XLSX.writeFile(workbook, filename);
};

/**
 * Encuentra columnas comunes entre todos los archivos
 */
export const findCommonColumns = (files: ExcelFile[]): string[] => {
  if (files.length === 0) return [];
  
  return files[0].columns.filter(col => 
    files.every(f => f.columns.includes(col))
  );
};