import { FileSpreadsheet, X } from 'lucide-react';
import type { ExcelFile } from '../types';

interface FileListProps {
  files: ExcelFile[];
  onRemove: (fileId: string) => void;
}

export const FileList: React.FC<FileListProps> = ({ files, onRemove }) => {
  if (files.length === 0) return null;

  return (
    <div className="space-y-3">
      <h3 className="text-lg font-semibold text-gray-800">
        Archivos cargados ({files.length})
      </h3>
      
      <div className="space-y-2">
        {files.map((file, idx) => (
          <div 
            key={file.id} 
            className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <div className="flex-shrink-0 w-10 h-10 bg-green-100 rounded-full flex items-center justify-center font-bold text-green-700">
                {idx + 1}
              </div>
              
              <FileSpreadsheet className="w-8 h-8 text-green-600 flex-shrink-0" />
              
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-800 truncate">
                  {file.name}
                </p>
                <p className="text-sm text-gray-500">
                  {file.data.length} filas • {file.columns.length} columnas
                </p>
                
                <div className="flex flex-wrap gap-1 mt-1">
                  {file.columns.slice(0, 5).map((col, i) => (
                    <span 
                      key={i} 
                      className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded"
                    >
                      {col}
                    </span>
                  ))}
                  {file.columns.length > 5 && (
                    <span className="text-xs text-gray-400">
                      +{file.columns.length - 5} más
                    </span>
                  )}
                </div>
              </div>
            </div>
            
            <button 
              onClick={() => onRemove(file.id)} 
              className="p-2 text-red-500 hover:bg-red-50 rounded-lg flex-shrink-0 ml-2 transition-colors"
              title="Eliminar archivo"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};