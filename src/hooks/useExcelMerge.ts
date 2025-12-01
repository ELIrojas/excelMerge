import { useState, useCallback } from 'react';
import type { ExcelFile, MergeResult, MergeMode } from '../types';
import { 
  readExcelFile, 
  stackFiles, 
  mergeWithKey, 
  findCommonColumns 
} from '../utils/excelUtils';

export const useExcelMerge = () => {
  const [files, setFiles] = useState<ExcelFile[]>([]);
  const [mergeMode, setMergeMode] = useState<MergeMode>('stack');
  const [keyColumn, setKeyColumn] = useState('');
  const [result, setResult] = useState<MergeResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Agrega un archivo Excel a la lista
   */
  const addFile = useCallback(async (file: File) => {
    setLoading(true);
    setError(null);
    
    try {
      const excelFile = await readExcelFile(file);
      setFiles(prev => [...prev, excelFile]);
      setResult(null); // Limpiar resultado anterior
    } catch (err) {
      setError('Error al cargar el archivo. Verifica que sea un Excel válido.');
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Elimina un archivo de la lista
   */
  const removeFile = useCallback((fileId: string) => {
    setFiles(prev => prev.filter(f => f.id !== fileId));
    setResult(null);
  }, []);

  /**
   * Cambia el modo de fusión
   */
  const changeMergeMode = useCallback((mode: MergeMode) => {
    setMergeMode(mode);
    setResult(null);
  }, []);

  /**
   * Cambia la columna clave seleccionada
   */
  const changeKeyColumn = useCallback((column: string) => {
    setKeyColumn(column);
  }, []);

  /**
   * Ejecuta la fusión de archivos
   */
  const performMerge = useCallback(() => {
    // Validaciones
    if (files.length === 0) {
      setError('Debes cargar al menos un archivo');
      return;
    }

    if (mergeMode === 'merge') {
      if (!keyColumn) {
        setError('Debes seleccionar una columna clave');
        return;
      }
      
      const missingKey = files.find(f => !f.columns.includes(keyColumn));
      if (missingKey) {
        setError(`El archivo "${missingKey.name}" no tiene la columna "${keyColumn}"`);
        return;
      }
    }

    setLoading(true);
    setError(null);
    
    try {
      const merged = mergeMode === 'stack' 
        ? stackFiles(files)
        : mergeWithKey(files, keyColumn);
      
      setResult(merged);
    } catch (err) {
      setError('Error al procesar los archivos');
    } finally {
      setLoading(false);
    }
  }, [files, mergeMode, keyColumn]);

  /**
   * Reinicia todo el estado
   */
  const reset = useCallback(() => {
    setFiles([]);
    setKeyColumn('');
    setResult(null);
    setError(null);
    setMergeMode('stack');
  }, []);

  // Columnas comunes entre todos los archivos
  const commonColumns = findCommonColumns(files);

  // Verifica si se puede ejecutar la fusión
  const canMerge = mergeMode === 'stack' 
    ? files.length > 0 
    : files.length > 0 && keyColumn && commonColumns.length > 0;

  return {
    // Estado
    files,
    mergeMode,
    keyColumn,
    result,
    loading,
    error,
    commonColumns,
    canMerge,
    
    // Acciones
    addFile,
    removeFile,
    changeMergeMode,
    changeKeyColumn,
    performMerge,
    reset
  };
};