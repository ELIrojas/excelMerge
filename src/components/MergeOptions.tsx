import { Layers, Link, Key, AlertCircle } from 'lucide-react';
import type { MergeMode } from '../types';

interface MergeOptionsProps {
  commonColumns: string[];
  selectedMode: MergeMode;
  onModeChange: (mode: MergeMode) => void;
  keyColumn: string;
  onKeyColumnChange: (column: string) => void;
}

export const MergeOptions: React.FC<MergeOptionsProps> = ({
  commonColumns,
  selectedMode,
  onModeChange,
  keyColumn,
  onKeyColumnChange
}) => {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-800">Modo de fusión</h3>
      
      {/* Botones de modo */}
      <div className="grid grid-cols-2 gap-4">
        {/* Modo: Apilar */}
        <button
          onClick={() => onModeChange('stack')}
          className={`p-4 border-2 rounded-lg transition-all ${
            selectedMode === 'stack' 
              ? 'border-blue-500 bg-blue-50' 
              : 'border-gray-300 hover:border-gray-400'
          }`}
        >
          <div className="flex items-center gap-3 mb-2">
            <Layers 
              className={`w-6 h-6 ${
                selectedMode === 'stack' ? 'text-blue-600' : 'text-gray-500'
              }`} 
            />
            <span className="font-semibold">Apilar archivos</span>
          </div>
          <p className="text-xs text-gray-600 text-left">
            Une todos los datos uno debajo del otro (sin eliminar duplicados)
          </p>
        </button>

        {/* Modo: Fusionar */}
        <button
          onClick={() => onModeChange('merge')}
          disabled={commonColumns.length === 0}
          className={`p-4 border-2 rounded-lg transition-all ${
            selectedMode === 'merge' 
              ? 'border-green-500 bg-green-50' 
              : commonColumns.length === 0
              ? 'border-gray-200 bg-gray-100 cursor-not-allowed opacity-50'
              : 'border-gray-300 hover:border-gray-400'
          }`}
        >
          <div className="flex items-center gap-3 mb-2">
            <Link 
              className={`w-6 h-6 ${
                selectedMode === 'merge' ? 'text-green-600' : 'text-gray-500'
              }`} 
            />
            <span className="font-semibold">Fusionar con clave</span>
          </div>
          <p className="text-xs text-gray-600 text-left">
            Une filas basándose en una columna común (elimina duplicados)
          </p>
        </button>
      </div>

      {/* Advertencia: No hay columnas comunes */}
      {selectedMode === 'merge' && commonColumns.length === 0 && (
        <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-yellow-800 font-medium">
              No hay columnas comunes entre los archivos
            </p>
            <p className="text-xs text-yellow-700 mt-1">
              Para fusionar con clave, todos los archivos deben tener al menos una columna con el mismo nombre (ej: "ID", "Código", "Nombre")
            </p>
            <p className="text-xs text-yellow-700 mt-2 font-medium">
              💡 Sugerencia: Usa el modo "Apilar archivos" para combinar todos los datos sin fusionar.
            </p>
          </div>
        </div>
      )}

      {/* Selector de columna clave */}
      {selectedMode === 'merge' && commonColumns.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Key className="w-5 h-5 text-green-600" />
            <h4 className="font-semibold text-gray-800">Columna clave</h4>
          </div>
          
          <p className="text-sm text-gray-600">
            Las filas con el mismo valor en esta columna se fusionarán en una sola
          </p>
          
          <select 
            value={keyColumn} 
            onChange={(e) => onKeyColumnChange(e.target.value)} 
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
          >
            <option value="">Selecciona una columna...</option>
            {commonColumns.map((col) => (
              <option key={col} value={col}>{col}</option>
            ))}
          </select>
          
          {keyColumn && (
            <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-sm text-green-800">
                <strong>✓ Columna seleccionada:</strong> {keyColumn}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};