from db import ejecutar_query, ejecutar_query_uno
from typing import List, Dict, Optional

def buscar_recetas_por_ingredientes(ingredientes: List[str], usuario_id: Optional[int] = None) -> List[Dict]:
    """Buscar recetas que contengan los ingredientes especificados"""
    if not ingredientes:
        return []
    
    # Guardar en historial si hay usuario autenticado
    if usuario_id:
        try:
            query_historial = """
                INSERT INTO historial_busquedas (usuario_id, ingredientes)
                VALUES (%s, %s)
            """
            ejecutar_query(query_historial, (usuario_id, ingredientes), fetch=False)
        except:
            pass  # No fallar si no se puede guardar el historial
    
    # Buscar recetas que contengan TODOS los ingredientes
    query = """
        SELECT r.*, 
               CASE WHEN f.id IS NOT NULL THEN true ELSE false END as es_favorito
        FROM recetas r
        LEFT JOIN favoritos f ON r.id = f.receta_id AND f.usuario_id = %s
        WHERE r.ingredientes @> %s
        ORDER BY r.fecha_creacion DESC
    """
    
    recetas = ejecutar_query(query, (usuario_id, ingredientes))
    return [dict(r) for r in recetas]

def obtener_receta_por_id(receta_id: int, usuario_id: Optional[int] = None) -> Optional[Dict]:
    """Obtener una receta por su ID"""
    query = """
        SELECT r.*,
               CASE WHEN f.id IS NOT NULL THEN true ELSE false END as es_favorito
        FROM recetas r
        LEFT JOIN favoritos f ON r.id = f.receta_id AND f.usuario_id = %s
        WHERE r.id = %s
    """
    receta = ejecutar_query_uno(query, (usuario_id, receta_id))
    return dict(receta) if receta else None

def obtener_todas_recetas(usuario_id: Optional[int] = None) -> List[Dict]:
    """Obtener todas las recetas"""
    query = """
        SELECT r.*,
               CASE WHEN f.id IS NOT NULL THEN true ELSE false END as es_favorito
        FROM recetas r
        LEFT JOIN favoritos f ON r.id = f.receta_id AND f.usuario_id = %s
        ORDER BY r.fecha_creacion DESC
    """
    recetas = ejecutar_query(query, (usuario_id,))
    return [dict(r) for r in recetas]

def obtener_ingredientes_unicos() -> List[str]:
    """Obtener lista de todos los ingredientes únicos"""
    query = """
        SELECT DISTINCT unnest(ingredientes) as ingrediente
        FROM recetas
        ORDER BY ingrediente
    """
    resultados = ejecutar_query(query)
    return [r['ingrediente'] for r in resultados]
