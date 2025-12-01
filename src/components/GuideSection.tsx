export const GuideSection: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-lg font-bold text-gray-800 mb-3">
        📖 Guía de uso
      </h3>
      
      <div className="space-y-3 text-sm text-gray-700">
        {/* Modo: Apilar */}
        <div className="p-3 bg-blue-50 rounded-lg">
          <p className="font-semibold text-blue-900 mb-1">
            🔹 Modo: Apilar archivos
          </p>
          <p className="text-blue-800">
            Une todos los datos uno debajo del otro. No elimina duplicados. 
          </p>
        </div>
        
        {/* Modo: Fusionar */}
        <div className="p-3 bg-green-50 rounded-lg">
          <p className="font-semibold text-green-900 mb-1">
            🔹 Modo: Fusionar con clave
          </p>
          <p className="text-green-800">
            Combina filas que tienen el mismo valor en la columna clave. 
            Elimina duplicados. Requiere al menos una columna común en todos los archivos.
          </p>
        </div>

        {/* Ejemplo práctico */}
        <div className="p-3 bg-purple-50 rounded-lg">
          <p className="font-semibold text-purple-900 mb-1">
            💡 Ejemplo práctico
          </p>
          <div className="text-purple-800 space-y-1 text-xs">
            <p><strong>Archivo 1:</strong> ID | Nombre | Edad</p>
            <p><strong>Archivo 2:</strong> ID | Email | Teléfono</p>
            <p><strong>Columna clave:</strong> ID</p>
            <p><strong>Resultado:</strong> ID | Nombre | Edad | Email | Teléfono</p>
          </div>
        </div>
      </div>
    </div>
  );
};