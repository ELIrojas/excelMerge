import { Download, FileText, RefreshCw } from 'lucide-react';
import { FileUploader } from './components/FileUploader';
import { FileList } from './components/FileList';
import { GuideSection } from './components/GuideSection';
import { MergeOptions } from './components/MergeOptions';
import { MergePreview } from './components/MergePreview';
import { useExcelMerge } from './hooks/useExcelMerge';
import { exportToExcel } from './utils/excelUtils';

function App() {
  const {
    files,
    mergeMode,
    keyColumn,
    result,
    loading,
    error,
    commonColumns,
    canMerge,
    addFile,
    removeFile,
    changeMergeMode,
    changeKeyColumn,
    performMerge,
    reset
  } = useExcelMerge();

  const handleDownload = () => {
    if (!result) return;
    
    const filename = mergeMode === 'stack' 
      ? 'archivos_apilados.xlsx'
      : 'archivos_fusionados.xlsx';
    
    exportToExcel(result.data, result.columns, filename);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2 flex items-center gap-2">
                <FileText size={40} color="#217346" />
                Excel Merge Tool
        </h1>
          <h1 className="text-gray-600 text-2xl  ">
            Fusiona múltiples archivos Excel en uno solo.
          </h1>
        </div>

        <div className="mb-6">
          <GuideSection />
        </div>

        <div className="mb-6">
          <FileUploader 
            onFileSelect={addFile} 
            isLoading={loading} 
          />
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-800 font-medium">❌ {error}</p>
          </div>
        )}

        {files.length > 0 && (
          <div className="mb-6">
            <FileList 
              files={files} 
              onRemove={removeFile} 
            />
          </div>
        )}

        {files.length > 0 && (
          <div className="mb-6 bg-white rounded-xl shadow-lg p-6">
            <MergeOptions 
              commonColumns={commonColumns}
              selectedMode={mergeMode}
              onModeChange={changeMergeMode}
              keyColumn={keyColumn}
              onKeyColumnChange={changeKeyColumn}
            />

            <div className="mt-6 flex gap-3">
              <button
                onClick={performMerge}
                disabled={!canMerge || loading}
                className="flex-1 py-3 px-6 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-blue-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md hover:shadow-lg"
              >
                {loading ? 'Procesando...' : `${mergeMode === 'stack' ? 'Apilar' : 'Fusionar'} archivos`}
              </button>

              {files.length > 0 && (
                <button
                  onClick={reset}
                  className="py-3 px-6 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 transition-all flex items-center gap-2"
                >
                  <RefreshCw className="w-4 h-4" />
                  Reiniciar
                </button>
              )}
            </div>
          </div>
        )}

        {result && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <MergePreview 
              result={result}
              mode={mergeMode}
            />

            <div className="mt-6">
              <button
                onClick={handleDownload}
                className="w-full py-3 px-6 bg-gradient-to-r from-green-600 to-green-700 text-white font-semibold rounded-lg hover:from-green-700 hover:to-green-800 transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
              >
                <Download className="w-5 h-5" />
                Descargar Excel fusionado
                
              </button>
            </div>
          </div>
        )}

        <div className="mt-8 text-center text-sm text-gray-600">
          <p>Asegúrate de que los archivos Excel tengan columnas con nombres idénticos si quieres fusionarlos</p>
        </div>
      </div>
    </div>
  );
}

export default App;