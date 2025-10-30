# Code Review Test Repository

Este repositorio contiene código con múltiples problemas intencionales para probar herramientas de code review automático.

## Archivos incluidos

### 1. user_service.js (JavaScript/Node.js)
Servicio de autenticación de usuarios con los siguientes problemas:
- **SQL Injection**: Concatenación directa de strings en queries SQL
- **Credenciales hardcodeadas**: Password de admin en el código
- **Hash débil**: Uso de MD5 para passwords
- **Variables globales**: Uso de var y variables globales
- **Código comentado**: Función antigua comentada en lugar de eliminar
- **Falta de validación**: No valida email en updateUserEmail
- **Sin autorización**: deleteUser no verifica permisos
- **Logging inseguro**: Imprime información sensible en consola
- **Código redundante**: función isAdmin puede simplificarse

### 2. payment_processor.py (Python)
Procesador de pagos con problemas de seguridad:
- **API keys hardcodeadas**: Credenciales en el código fuente
- **Logging de datos sensibles**: Imprime números de tarjeta y CVV
- **SSL deshabilitado**: verify=False en requests
- **Almacenamiento inseguro**: Guarda tarjetas en texto plano
- **Manejo de excepciones pobre**: Bare except sin especificar tipo
- **Sin validación**: validate_card solo verifica longitud
- **Lógica ineficiente**: Filtra transacciones después de recibirlas todas
- **Hard timeout**: 30 segundos fijos sin configuración

### 3. DataManager.java (Java)
Gestor de base de datos con múltiples problemas:
- **SQL Injection**: En múltiples métodos (getUserById, updateUser, etc.)
- **Credenciales hardcodeadas**: Usuario y password de BD en código
- **Resource leak**: No cierra Statement ni ResultSet
- **Passwords expuestos**: Devuelve y exporta passwords en texto plano
- **Error handling pobre**: Silencia errores o solo printStackTrace
- **Driver obsoleto**: Usa com.mysql.jdbc.Driver (deprecado)
- **Connection estática**: Comparte conexión entre instancias
- **Búsqueda ineficiente**: Carga todos los usuarios para buscar

### 4. api_client.ts (TypeScript)
Cliente de API con problemas de diseño:
- **API key en URL**: Expone la key en query parameters
- **Sin validación de entrada**: createUser acepta cualquier dato
- **Comparación con ==**: Usa == en lugar de ===
- **Sin manejo de errores**: fetchUser no tiene try-catch
- **Validación débil**: isValidEmail solo verifica que contenga @
- **Bug en formatDate**: Usa getDay() en lugar de getDate()
- **Ineficiencia**: searchUsers descarga todos los usuarios
- **Sin Content-Type**: updateUser no establece headers
- **@ts-ignore**: Ignora errores de TypeScript
- **Sin exponential backoff**: Retry con delay fijo

## Tipos de problemas incluidos

1. **Seguridad**
   - SQL Injection
   - Credenciales hardcodeadas
   - Datos sensibles en logs
   - SSL/TLS deshabilitado
   - Almacenamiento inseguro

2. **Calidad de código**
   - Código duplicado
   - Código comentado
   - Variables globales
   - Funciones demasiado largas

3. **Performance**
   - Consultas N+1
   - Carga completa de datos para filtrar
   - Sin paginación

4. **Mantenibilidad**
   - Falta de documentación
   - Nombres poco descriptivos
   - Código acoplado
   - Sin pruebas

5. **Bugs**
   - Lógica incorrecta
   - Comparaciones con ==
   - Métodos de Date incorrectos
   - Resource leaks

## Uso

Este código NO debe usarse en producción. Es únicamente para testing de herramientas de análisis estático y code review.

## Objetivo

Evaluar la capacidad de herramientas como GitHub Copilot, SonarQube, ESLint, etc. para detectar estos problemas.
