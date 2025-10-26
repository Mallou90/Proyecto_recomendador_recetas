import os
from dotenv import load_dotenv

load_dotenv()

# Configuración de la base de datos Neon
DATABASE_URL = os.getenv('DATABASE_URL')

# Configuración de la aplicación
SECRET_KEY = os.getenv('SECRET_KEY', 'tu-clave-secreta-super-segura-cambiala-en-produccion')
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 24 * 7  # 7 días

# Configuración de Streamlit
PAGE_TITLE = "Buscador de Recetas"
PAGE_ICON = "🍳"
LAYOUT = "wide"
