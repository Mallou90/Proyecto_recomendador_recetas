import bcrypt
import jwt
from datetime import datetime, timedelta
from config import SECRET_KEY, ALGORITHM, ACCESS_TOKEN_EXPIRE_MINUTES
from db import ejecutar_query_uno, ejecutar_query
from typing import Optional, Dict

def hash_contrasena(contrasena: str) -> str:
    """Hashear contraseña con bcrypt"""
    salt = bcrypt.gensalt()
    return bcrypt.hashpw(contrasena.encode('utf-8'), salt).decode('utf-8')

def verificar_contrasena(contrasena: str, contrasena_hash: str) -> bool:
    """Verificar contraseña contra hash"""
    return bcrypt.checkpw(contrasena.encode('utf-8'), contrasena_hash.encode('utf-8'))

def crear_token_acceso(data: dict) -> str:
    """Crear token JWT"""
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)

def verificar_token(token: str) -> Optional[Dict]:
    """Verificar y decodificar token JWT"""
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return payload
    except jwt.ExpiredSignatureError:
        return None
    except jwt.InvalidTokenError:
        return None

def registrar_usuario(nombre_usuario: str, email: str, contrasena: str) -> Optional[Dict]:
    """Registrar un nuevo usuario"""
    try:
        contrasena_hash = hash_contrasena(contrasena)
        query = """
            INSERT INTO usuarios (nombre_usuario, email, contrasena_hash)
            VALUES (%s, %s, %s)
            RETURNING id, nombre_usuario, email, fecha_creacion
        """
        usuario = ejecutar_query_uno(query, (nombre_usuario, email, contrasena_hash))
        return dict(usuario) if usuario else None
    except Exception as e:
        if 'unique constraint' in str(e).lower():
            return None
        raise e

def autenticar_usuario(identificador: str, contrasena: str) -> Optional[Dict]:
    """Autenticar usuario por email o nombre de usuario"""
    # Buscar por email o nombre de usuario
    query = """
        SELECT id, nombre_usuario, email, contrasena_hash, fecha_creacion
        FROM usuarios
        WHERE email = %s OR nombre_usuario = %s
    """
    usuario = ejecutar_query_uno(query, (identificador, identificador))
    
    if not usuario:
        return None
    
    if not verificar_contrasena(contrasena, usuario['contrasena_hash']):
        return None
    
    # No devolver el hash de contraseña
    usuario_dict = dict(usuario)
    del usuario_dict['contrasena_hash']
    return usuario_dict

def obtener_usuario_por_id(usuario_id: int) -> Optional[Dict]:
    """Obtener usuario por ID"""
    query = """
        SELECT id, nombre_usuario, email, fecha_creacion
        FROM usuarios
        WHERE id = %s
    """
    usuario = ejecutar_query_uno(query, (usuario_id,))
    return dict(usuario) if usuario else None
