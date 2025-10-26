import psycopg2
from psycopg2.extras import RealDictCursor
from config import DATABASE_URL
from typing import List, Dict, Optional
import streamlit as st

@st.cache_resource
def get_connection():
    """Obtener conexión a la base de datos con pool de conexiones"""
    return psycopg2.connect(DATABASE_URL)

def ejecutar_query(query: str, params: tuple = None, fetch: bool = True):
    """Ejecutar una query en la base de datos"""
    conn = get_connection()
    try:
        with conn.cursor(cursor_factory=RealDictCursor) as cur:
            cur.execute(query, params)
            if fetch:
                result = cur.fetchall()
                conn.commit()
                return result
            conn.commit()
            return None
    except Exception as e:
        try:
            if conn and not conn.closed:
                conn.rollback()
        except Exception:
            pass
        raise e

def ejecutar_query_uno(query: str, params: tuple = None):
    """Ejecutar una query y obtener un solo resultado"""
    conn = get_connection()
    try:
        with conn.cursor(cursor_factory=RealDictCursor) as cur:
            cur.execute(query, params)
            result = cur.fetchone()
            conn.commit()
            return result
    except Exception as e:
        try:
            if conn and not conn.closed:
                conn.rollback()
        except Exception:
            pass
        raise e
