import { CheckCircle, Table } from 'lucide-react';
import type { MergeResult, MergeMode } from '../types';

interface MergePreviewProps {
  result: MergeResult;
  mode: MergeMode;
}

export const MergePreview: React.FC<MergePreviewProps> = ({ result, mode }) => {
  const previewRows = result.data.slice(0, 10);

  return (
    <div className="space-y-4">
      {/* Título */}
      <div className="flex items-center gap-2">
        <CheckCircle className="w-6 h-6 text-green-600" />
        <h3 className="text-lg font-semibold text-gray-800">
          Resultado de la {mode === 'stack' ? 'unión' : 'fusión'}
        </h3>
      </div>
      
      <div className="grid grid-cols-3 gap-4">
        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-600 font-medium">Total filas</p>
          <p className="text-2xl font-bold text-blue-800">
            {result.stats.totalRows}
          </p>
        </div>
        
        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-sm text-green-600 font-medium">Archivos procesados</p>
          <p className="text-2xl font-bold text-green-800">
            {result.stats.filesProcessed}
          </p>
        </div>
        
        <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-sm text-yellow-600 font-medium">
            {mode === 'stack' ? 'Duplicados' : 'Duplicados fusionados'}
          </p>
          <p className="text-2xl font-bold text-yellow-800">
            {result.stats.duplicatesRemoved}
          </p>
        </div>
      </div>

      <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
        <p className="text-sm text-green-800 font-medium">
          ✓ Columnas ({result.columns.length}): {result.columns.join(' → ')}
        </p>
      </div>

      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <div className="bg-gray-50 px-4 py-3 border-b border-gray-200 flex items-center gap-2">
          <Table className="w-4 h-4 text-gray-600" />
          <span className="text-sm font-medium text-gray-700">
            Vista previa (primeras 10 filas)
          </span>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-100">
              <tr>
                {result.columns.map((col, i) => (
                  <th 
                    key={i} 
                    className="px-3 py-2 text-left font-semibold text-gray-700 border-b border-gray-200 whitespace-nowrap"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {previewRows.map((row, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  {result.columns.map((col, j) => (
                    <td 
                      key={j} 
                      className="px-3 py-2 border-b border-gray-100 whitespace-nowrap"
                    >
                      {row[col] !== undefined && row[col] !== '' 
                        ? String(row[col]) 
                        : '—'
                      }
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {result.data.length > 10 && (
          <div className="bg-gray-50 px-4 py-2 text-center border-t border-gray-200">
            <p className="text-sm text-gray-600">
              ... y {result.data.length - 10} filas más
            </p>
          </div>
        )}
      </div>
    </div>
  );
};