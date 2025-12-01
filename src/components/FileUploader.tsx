import { useRef } from 'react';
import { Upload } from 'lucide-react';

interface FileUploaderProps {
  onFileSelect: (file: File) => void;
  isLoading: boolean;
}

export const FileUploader: React.FC<FileUploaderProps> = ({ 
  onFileSelect, 
  isLoading 
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClick = () => {
    inputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onFileSelect(file);
      // Limpiar input para poder subir el mismo archivo de nuevo
      if (inputRef.current) {
        inputRef.current.value = '';
      }
    }
  };

  return (
    <div className="w-full">
      <input 
        ref={inputRef}
        type="file" 
        accept=".xlsx,.xls" 
        onChange={handleFileChange} 
        className="hidden" 
        disabled={isLoading} 
      />
      
      <button 
        onClick={handleClick} 
        disabled={isLoading} 
        className="w-full p-8 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <div className="flex flex-col items-center gap-3">
          <Upload className="w-12 h-12 text-gray-400" />
          <div>
            <p className="text-lg font-medium text-gray-700">
              {isLoading ? 'Cargando archivo...' : 'Cargar archivo Excel'}
            </p>
            <p className="text-sm text-gray-500 mt-1">
              Formatos soportados: .xlsx, .xls
            </p>
          </div>
        </div>
      </button>
    </div>
  );
};