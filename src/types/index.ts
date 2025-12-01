export interface ExcelFile {
  id: string;
  name: string;
  data: Record<string, any>[];
  columns: string[];
}

export interface MergeResult {
  data: Record<string, any>[];
  columns: string[];
  stats: {
    totalRows: number;
    duplicatesRemoved: number;
    filesProcessed: number;
  };
}

export type MergeMode = 'stack' | 'merge';