from db import ejecutar_query, ejecutar_query_uno
from typing import List, Dict

def agregar_favorito(usuario_id: int, receta_id: int) -> bool:
    """Agregar una receta a favoritos"""
    try:
        query = """
            INSERT INTO favoritos (usuario_id, receta_id)
            VALUES (%s, %s)
            ON CONFLICT (usuario_id, receta_id) DO NOTHING
        """
        ejecutar_query(query, (usuario_id, receta_id), fetch=False)
        return True
    except:
        return False

def quitar_favorito(usuario_id: int, receta_id: int) -> bool:
    """Quitar una receta de favoritos"""
    try:
        query = """
            DELETE FROM favoritos
            WHERE usuario_id = %s AND receta_id = %s
        """
        ejecutar_query(query, (usuario_id, receta_id), fetch=False)
        return True
    except:
        return False

def obtener_favoritos(usuario_id: int) -> List[Dict]:
    """Obtener todas las recetas favoritas de un usuario"""
    query = """
        SELECT r.*, f.fecha_agregado, true as es_favorito
        FROM recetas r
        INNER JOIN favoritos f ON r.id = f.receta_id
        WHERE f.usuario_id = %s
        ORDER BY f.fecha_agregado DESC
    """
    favoritos = ejecutar_query(query, (usuario_id,))
    return [dict(f) for f in favoritos]

def es_favorito(usuario_id: int, receta_id: int) -> bool:
    """Verificar si una receta es favorita"""
    query = """
        SELECT id FROM favoritos
        WHERE usuario_id = %s AND receta_id = %s
    """
    resultado = ejecutar_query_uno(query, (usuario_id, receta_id))
    return resultado is not None

def obtener_historial_busquedas(usuario_id: int, limite: int = 10) -> List[Dict]:
    """Obtener el historial de búsquedas de un usuario"""
    query = """
        SELECT ingredientes, fecha_busqueda
        FROM historial_busquedas
        WHERE usuario_id = %s
        ORDER BY fecha_busqueda DESC
        LIMIT %s
    """
    historial = ejecutar_query(query, (usuario_id, limite))
    return [dict(h) for h in historial]
