# Memoria del Proyecto: Buscador de Recetas

## 1. Descripción General
Aplicación web para buscar recetas por ingredientes, con autenticación, favoritos e historial, desarrollada en Python (Streamlit) y PostgreSQL.

## 2. Objetivos
- Permitir a usuarios buscar recetas según ingredientes disponibles.
- Gestionar usuarios, favoritos e historial de búsquedas.
- Ofrecer una interfaz moderna y fácil de usar.

## 3. Arquitectura y Tecnologías
- **Frontend/Backend:** Streamlit (Python)
- **Base de datos:** PostgreSQL (Neon)
- **Gestión de dependencias:** requirements.txt y setup.py
- **Encapsulamiento:** Paquete Python en carpeta `backend`

## 4. Estructura del Proyecto
```
backend/
│   app.py         # Interfaz principal Streamlit
│   auth.py        # Autenticación y JWT
│   config.py      # Configuración
│   db.py          # Conexión a base de datos
│   recetas.py     # Lógica de recetas
│   favoritos.py   # Lógica de favoritos
│   __init__.py    # Paquete buscador_recetas
│   setup.py       # Instalador del paquete
requirements.txt   # Dependencias Python
.env.example       # Variables de entorno
README.md          # Documentación principal
MEMORIA.md         # Memoria del proyecto
scripts/           # SQL para crear y poblar tablas
```

## 5. Principales Funcionalidades
- Registro y login de usuarios (bcrypt, JWT)
- Búsqueda de recetas por ingredientes
- Visualización de recetas y detalle
- Gestión de favoritos
- Historial de búsquedas

## 6. Encapsulamiento y Entrega
- El backend está encapsulado como paquete Python (`buscador_recetas`).
- Instalación local: `pip install -e backend`
- Ejecución: `streamlit run backend/app.py`

## 7. Problemas Resueltos
- Unificación de formato de ingredientes (string/array)
- Corrección de imports para compatibilidad con Streamlit y paquete
- Limpieza de archivos y dependencias
- Validación de botones y gestión de favoritos

## 8. Mejoras Futuras
- Añadir imágenes a las recetas
- Filtros avanzados (categoría, dificultad)
- Exportar recetas y favoritos
- Dockerización para despliegue

## 9. Conclusión
El proyecto cumple los objetivos de búsqueda, gestión y visualización de recetas, con una arquitectura limpia y lista para entrega profesional.

# 10. Proceso de Desarrollo

## Inicio
- Revisión de requisitos y objetivos del proyecto.
- Instalación de entorno Python y dependencias iniciales.
- Configuración de base de datos PostgreSQL (Neon) y variables de entorno.

## Backend y Base de Datos
- Creación de scripts SQL para tablas y datos de ejemplo.
- Desarrollo de módulos Python: autenticación, recetas, favoritos, historial, conexión DB.
- Pruebas de conexión y queries con datos reales.

## Frontend y UI
- Implementación de interfaz con Streamlit: navegación, formularios, visualización de recetas.
- Integración de login, registro, favoritos y detalle de recetas.
- Mejoras visuales y usabilidad.

## Importación y Formato de Recetas
- Importación de recetas adicionales y unificación de formato de ingredientes.
- Corrección de errores de formato (arrays, strings, corchetes, comillas).
- Validación de compatibilidad entre backend y frontend.

## Debugging y Limpieza
- Solución de errores en botones, favoritos y visualización.
- Limpieza de archivos redundantes y scripts antiguos.
- Revisión y depuración de imports y dependencias.

## Encapsulamiento y Entrega
- Reorganización del backend como paquete Python.
- Creación de `setup.py` y documentación de instalación.
- Actualización de README y generación de memoria técnica.

## Finalización
- Validación funcional completa.
- Entrega del proyecto con estructura profesional y documentación.
