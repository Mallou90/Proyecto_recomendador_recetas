# 🍳 Buscador de Recetas

Aplicación web para buscar recetas por ingredientes, construida con Python, Streamlit y PostgreSQL (Neon).

## 🚀 Características

- ✅ **Autenticación de usuarios** - Registro e inicio de sesión seguro con bcrypt
- 🔍 **Búsqueda por ingredientes** - Encuentra recetas basadas en los ingredientes que tienes
- ❤️ **Sistema de favoritos** - Guarda tus recetas favoritas
- 📜 **Historial de búsquedas** - Revisa tus búsquedas anteriores
- 🇪🇸 **Completamente en español** - Interfaz y base de datos en español

## 📋 Requisitos

- Python 3.8+
- PostgreSQL (Neon)
- pip

## 🛠️ Instalación

```powershell

```

**O instala el paquete encapsulado:**
```powershell
pip install -e backend
```
\`\`\`bash
pip install -r requirements.txt
\`\`\`

3. **Configura las variables de entorno:**
   - Copia `.env.example` a `.env`
   - Completa con tu `DATABASE_URL` de Neon
   - Genera una clave secreta segura para `SECRET_KEY`

4. **Ejecuta los scripts SQL:**
   - Ejecuta `scripts/001-crear-tablas-espanol.sql` para crear las tablas
```powershell
streamlit run backend/app.py
```
\`\`\`bash
streamlit run app.py
\`\`\`

## 📁 Estructura del Proyecto
├── backend/
│   ├── app.py         # Aplicación principal Streamlit
│   ├── auth.py        # Autenticación y JWT
│   ├── config.py      # Configuración
│   ├── db.py          # Conexión a base de datos
│   ├── recetas.py     # Lógica de recetas
│   ├── favoritos.py   # Lógica de favoritos
│   ├── __init__.py    # Paquete buscador_recetas
│   └── setup.py       # Instalador del paquete
├── requirements.txt   # Dependencias Python
├── .env.example       # Ejemplo de variables de entorno
├── README.md          # Este archivo
└── scripts/
   └── 001-crear-tablas-espanol.sql  
\`\`\`

## 🎯 Uso

1. **Registrarse:** Crea una cuenta con nombre de usuario, email y contraseña
2. **Iniciar sesión:** Accede con tu email o nombre de usuario
3. **Buscar recetas:** Selecciona ingredientes y encuentra recetas
4. **Agregar favoritos:** Marca tus recetas favoritas con el botón ❤️
5. **Ver historial:** Revisa tus búsquedas anteriores

## 🔒 Seguridad

- Contraseñas hasheadas con bcrypt
- Autenticación con JWT
- Tokens con expiración de 7 días
    streamlit run backend/app.py
 `backend/app.py`: Interfaz principal con Streamlit, navegación y páginas.
 `backend/auth.py`: Registro, login, gestión de usuarios y tokens.
 `backend/recetas.py`: Lógica de búsqueda y consulta de recetas.
 `backend/favoritos.py`: Gestión de favoritos e historial de búsquedas.
 `backend/db.py`: Conexión y utilidades para la base de datos PostgreSQL.
 `backend/config.py`: Carga de variables de entorno y configuración.
 `.env`: Credenciales y URL de la base de datos Neon.
 `scripts/`: SQL para crear y poblar tablas.
- Verifica que el usuario esté registrado
- Asegúrate de usar el email o nombre de usuario correcto
- La contraseña debe tener al menos 6 caracteres

## 📝 Licencia

 `backend/app.py`: Interfaz principal con Streamlit, navegación y páginas.
 `backend/auth.py`: Registro, login, gestión de usuarios y tokens.
 `backend/recetas.py`: Lógica de búsqueda y consulta de recetas.
 `backend/favoritos.py`: Gestión de favoritos e historial de búsquedas.
 `backend/db.py`: Conexión y utilidades para la base de datos PostgreSQL.
 `backend/config.py`: Carga de variables de entorno y configuración.
 `.env`: Credenciales y URL de la base de datos Neon.
 `scripts/`: SQL para crear y poblar tablas.
- **Búsqueda de recetas**: Busca recetas por ingredientes seleccionados, muestra resultados y detalle.
- **Favoritos**: Permite agregar y quitar recetas favoritas, y ver el listado personal.
- **Historial de búsquedas**: Guarda y muestra el historial de ingredientes buscados por usuario.
- **Visualización de recetas**: Tarjetas y detalle con imagen, ingredientes, instrucciones y métricas.

## Estructura de archivos

- `app.py`: Interfaz principal con Streamlit, navegación y páginas.
- `auth.py`: Registro, login, gestión de usuarios y tokens.
- `recetas.py`: Lógica de búsqueda y consulta de recetas.
- `favoritos.py`: Gestión de favoritos e historial de búsquedas.
- `db.py`: Conexión y utilidades para la base de datos PostgreSQL.
- `config.py`: Carga de variables de entorno y configuración.
- `.env`: Credenciales y URL de la base de datos Neon.
- `scripts/`: SQL para crear y poblar tablas.

## Esquema de base de datos

- **usuarios**: id, username, email, password_hash, fecha_registro
- **recetas**: id, nombre, ingredientes, instrucciones, tiempo_preparacion, dificultad, categoria, imagen_url, fecha_creacion
- **favoritos**: id, usuario_id, receta_id, fecha_agregado
- **historial_busquedas**: id, usuario_id, termino_busqueda, fecha_busqueda

## Cómo ejecutar la app

1. Instala dependencias:
   ```powershell
   pip install -r requirements.txt
   ```
2. Configura `.env` con tu URL de Neon.
3. Ejecuta los scripts SQL en `scripts/` para crear y poblar la base de datos.
4. Inicia la app:
   ```powershell
   streamlit run app.py
   ```

## Endpoints y funciones principales

- Registro: formulario en `/` → `pagina_registro()`
- Login: formulario en `/` → `pagina_login()`
- Buscar recetas: multiselect en `/` → `buscar_recetas_por_ingredientes()`
- Ver detalle: botón "Ver" en tarjeta → `obtener_receta_por_id()`
- Favoritos: botón ❤️/💔 y página → `agregar_favorito()`, `quitar_favorito()`, `obtener_favoritos()`
- Historial: botón en inicio → `obtener_historial_busquedas()`

## Notas
- Requiere PostgreSQL (Neon) activo y accesible.
- Las contraseñas se almacenan con hash seguro (bcrypt).
- JWT para sesiones seguras.
- Interfaz moderna con Streamlit.
