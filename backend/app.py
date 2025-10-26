import streamlit as st
from config import PAGE_TITLE, PAGE_ICON, LAYOUT
from auth import registrar_usuario, autenticar_usuario, crear_token_acceso, verificar_token, obtener_usuario_por_id
from recetas import buscar_recetas_por_ingredientes, obtener_receta_por_id, obtener_todas_recetas, obtener_ingredientes_unicos
from favoritos import agregar_favorito, quitar_favorito, obtener_favoritos, obtener_historial_busquedas
from datetime import datetime
from datetime import datetime

# Configuración de la página
st.set_page_config(page_title=PAGE_TITLE, page_icon=PAGE_ICON, layout=LAYOUT)

# Inicializar session state
if 'token' not in st.session_state:
    st.session_state.token = None
if 'usuario' not in st.session_state:
    st.session_state.usuario = None
if 'pagina' not in st.session_state:
    st.session_state.pagina = 'inicio'
if 'receta_seleccionada' not in st.session_state:
    st.session_state.receta_seleccionada = None

# Verificar sesión
def verificar_sesion():
    if st.session_state.token:
        payload = verificar_token(st.session_state.token)
        if payload:
            usuario_id = payload.get('sub')
            if usuario_id and not st.session_state.usuario:
                st.session_state.usuario = obtener_usuario_por_id(int(usuario_id))
            return True
        else:
            st.session_state.token = None
            st.session_state.usuario = None
    return False

# Función para cerrar sesión
def cerrar_sesion():
    st.session_state.token = None
    st.session_state.usuario = None
    st.session_state.pagina = 'inicio'
    st.rerun()

# Función para cambiar de página
def cambiar_pagina(pagina):
    st.session_state.pagina = pagina
    st.rerun()

# Header
def mostrar_header():
    col1, col2, col3 = st.columns([2, 3, 2])
    
    with col1:
        st.title(f"{PAGE_ICON} {PAGE_TITLE}")
    
    with col3:
        if st.session_state.usuario:
            st.write(f"👤 {st.session_state.usuario['nombre_usuario']}")
            col_nav1, col_nav2, col_nav3 = st.columns(3)
            with col_nav1:
                if st.button("🏠 Inicio", use_container_width=True):
                    cambiar_pagina('inicio')
            with col_nav2:
                if st.button("❤️ Favoritos", use_container_width=True):
                    cambiar_pagina('favoritos')
            with col_nav3:
                if st.button("🚪 Salir", use_container_width=True):
                    cerrar_sesion()
        else:
            col_login, col_register = st.columns(2)
            with col_login:
                if st.button("🔑 Iniciar Sesión", use_container_width=True):
                    cambiar_pagina('login')
            with col_register:
                if st.button("📝 Registrarse", use_container_width=True):
                    cambiar_pagina('registro')

# Página de login
def pagina_login():
    st.header("🔑 Iniciar Sesión")
    
    with st.form("login_form"):
        identificador = st.text_input("Email o Nombre de Usuario")
        contrasena = st.text_input("Contraseña", type="password")
        submit = st.form_submit_button("Iniciar Sesión", use_container_width=True)
        
        if submit:
            if not identificador or not contrasena:
                st.error("Por favor completa todos los campos")
            else:
                usuario = autenticar_usuario(identificador, contrasena)
                if usuario:
                    token = crear_token_acceso({"sub": str(usuario['id'])})
                    st.session_state.token = token
                    st.session_state.usuario = usuario
                    st.success(f"¡Bienvenido {usuario['nombre_usuario']}!")
                    cambiar_pagina('inicio')
                else:
                    st.error("Credenciales incorrectas")
    
    if st.button("← Volver al inicio"):
        cambiar_pagina('inicio')

# Página de registro
def pagina_registro():
    st.header("📝 Registrarse")
    
    with st.form("registro_form"):
        nombre_usuario = st.text_input("Nombre de Usuario")
        email = st.text_input("Email")
        contrasena = st.text_input("Contraseña", type="password")
        contrasena_confirm = st.text_input("Confirmar Contraseña", type="password")
        submit = st.form_submit_button("Registrarse", use_container_width=True)
        
        if submit:
            if not nombre_usuario or not email or not contrasena:
                st.error("Por favor completa todos los campos")
            elif contrasena != contrasena_confirm:
                st.error("Las contraseñas no coinciden")
            elif len(contrasena) < 6:
                st.error("La contraseña debe tener al menos 6 caracteres")
            else:
                usuario = registrar_usuario(nombre_usuario, email, contrasena)
                if usuario:
                    st.success("¡Registro exitoso! Ahora puedes iniciar sesión")
                    cambiar_pagina('login')
                else:
                    st.error("El nombre de usuario o email ya existe")
    
    if st.button("← Volver al inicio"):
        cambiar_pagina('inicio')

# Mostrar tarjeta de receta
def mostrar_tarjeta_receta(receta):
    with st.container():
        st.markdown(f"""
        <div style="border: 1px solid #ddd; border-radius: 10px; padding: 15px; margin: 10px 0;">
            <h3>{receta['nombre']}</h3>
        </div>
        """, unsafe_allow_html=True)
        
        col1, col2, col3 = st.columns([3, 1, 1])
        
        with col1:
            st.write(f"**Descripción:** {receta['descripcion']}")
            # Validar y limpiar ingredientes
            ingredientes = receta.get('ingredientes', [])
            if isinstance(ingredientes, str):
                ingredientes = ingredientes.replace('{', '').replace('}', '').replace('[', '').replace(']', '').replace('"', '').replace("'", '')
                ingredientes = [i.strip() for i in ingredientes.split(',') if i.strip()]
            st.write(f"**Ingredientes:** {', '.join(ingredientes[:5])}{'...' if len(ingredientes) > 5 else ''}")

            # Validar id y es_favorito
            receta_id = receta.get('id')
            try:
                receta_id = int(receta_id)
            except:
                receta_id = receta_id
            es_favorito = bool(receta.get('es_favorito', False))
        
        with col2:
            st.write(f"⏱️ {receta['tiempo_preparacion']} min")
            st.write(f"📊 {receta['dificultad']}")
            st.write(f"🍽️ {receta['porciones']} porciones")
        
        with col3:
            if st.button("👁️ Ver", key=f"ver_{receta_id}", use_container_width=True):
                st.session_state.receta_seleccionada = receta_id
                st.rerun()
            
            if st.session_state.usuario:
                if es_favorito:
                    if st.button("💔", key=f"fav_{receta_id}", use_container_width=True):
                        quitar_favorito(st.session_state.usuario['id'], receta_id)
                        st.rerun()
                else:
                    if st.button("❤️", key=f"fav_{receta_id}", use_container_width=True):
                        agregar_favorito(st.session_state.usuario['id'], receta_id)
                        st.rerun()

# Página de detalle de receta
def pagina_detalle_receta(receta_id):
    usuario_id = st.session_state.usuario['id'] if st.session_state.usuario else None
    receta = obtener_receta_por_id(receta_id, usuario_id)
    
    if not receta:
        st.error("Receta no encontrada")
        if st.button("← Volver"):
            st.session_state.receta_seleccionada = None
            st.rerun()
        return
    
    col1, col2 = st.columns([3, 1])
    
    with col1:
        st.header(receta['nombre'])
    
    with col2:
        if st.button("← Volver", use_container_width=True):
            st.session_state.receta_seleccionada = None
            st.rerun()
        
        if st.session_state.usuario:
            if receta.get('es_favorito'):
                if st.button("💔 Quitar de Favoritos", use_container_width=True):
                    quitar_favorito(st.session_state.usuario['id'], receta['id'])
                    st.rerun()
            else:
                if st.button("❤️ Agregar a Favoritos", use_container_width=True):
                    agregar_favorito(st.session_state.usuario['id'], receta['id'])
                    st.rerun()
    
    
    col1, col2, col3 = st.columns(3)
    with col1:
        st.metric("⏱️ Tiempo", f"{receta['tiempo_preparacion']} min")
    with col2:
        st.metric("📊 Dificultad", receta['dificultad'])
    with col3:
        st.metric("🍽️ Porciones", receta['porciones'])
    
    st.subheader("📝 Descripción")
    st.write(receta['descripcion'])
    
    st.subheader("🥘 Ingredientes")
    # Validar y limpiar ingredientes
    ingredientes = receta.get('ingredientes', [])
    if isinstance(ingredientes, str):
        ingredientes = ingredientes.replace('{', '').replace('}', '').replace('[', '').replace(']', '').replace('"', '').replace("'", '')
        ingredientes = [i.strip() for i in ingredientes.split(',') if i.strip()]
    for ingrediente in ingredientes:
        st.write(f"• {ingrediente}")
    
    st.subheader("👨‍🍳 Instrucciones")
    st.write(receta['instrucciones'])

# Página de inicio
def pagina_inicio():
    st.header("🔍 Buscar Recetas por Ingredientes")
    ingredientes_input = st.text_input(
        "Introduce los ingredientes que tienes (separados por comas):",
        help="Ejemplo: tomate, cebolla, ajo"
    )
    col1, col2 = st.columns([1, 4])
    with col1:
        buscar = st.button("🔍 Buscar Recetas", use_container_width=True)
    with col2:
        if st.session_state.usuario and st.button("📜 Ver Historial", use_container_width=True):
            historial = obtener_historial_busquedas(st.session_state.usuario['id'])
            if historial:
                st.subheader("📜 Historial de Búsquedas")
                for h in historial:
                    fecha = h['fecha_busqueda'].strftime("%d/%m/%Y %H:%M")
                    st.write(f"**{fecha}:** {', '.join(h['ingredientes'])}")
            else:
                st.info("No hay historial de búsquedas")
    if buscar and ingredientes_input:
        ingredientes_seleccionados = [i.strip() for i in ingredientes_input.split(',') if i.strip()]
        usuario_id = st.session_state.usuario['id'] if st.session_state.usuario else None
        recetas = buscar_recetas_por_ingredientes(ingredientes_seleccionados, usuario_id)
        if recetas:
            st.success(f"Se encontraron {len(recetas)} recetas")
            for receta in recetas:
                mostrar_tarjeta_receta(receta)
        else:
            st.warning("No se encontraron recetas con esos ingredientes")
    elif buscar:
        st.info("Introduce al menos un ingrediente para buscar")
    else:
        st.subheader("📚 Recetas Destacadas")
        usuario_id = st.session_state.usuario['id'] if st.session_state.usuario else None
        recetas = obtener_todas_recetas(usuario_id)
        import random
        if recetas:
            recetas_aleatorias = random.sample(recetas, min(6, len(recetas)))
            for receta in recetas_aleatorias:
                mostrar_tarjeta_receta(receta)
        else:
            st.info("No hay recetas disponibles. Ejecuta los scripts SQL para agregar recetas de ejemplo.")

# Página de favoritos
def pagina_favoritos():
    if not st.session_state.usuario:
        st.warning("Debes iniciar sesión para ver tus favoritos")
        if st.button("Iniciar Sesión"):
            cambiar_pagina('login')
        return
    
    st.header("❤️ Mis Recetas Favoritas")
    
    favoritos = obtener_favoritos(st.session_state.usuario['id'])
    
    if favoritos:
        st.success(f"Tienes {len(favoritos)} recetas favoritas")
        for receta in favoritos:
            mostrar_tarjeta_receta(receta)
    else:
        st.info("No tienes recetas favoritas aún. ¡Empieza a agregar algunas!")
        if st.button("Buscar Recetas"):
            cambiar_pagina('inicio')

# Main
def main():
    try:
        verificar_sesion()
        mostrar_header()
        st.markdown("---")
        # Mostrar detalle de receta si hay una seleccionada
        if st.session_state.receta_seleccionada:
            pagina_detalle_receta(st.session_state.receta_seleccionada)
        # Routing de páginas
        elif st.session_state.pagina == 'login':
            pagina_login()
        elif st.session_state.pagina == 'registro':
            pagina_registro()
        elif st.session_state.pagina == 'favoritos':
            pagina_favoritos()
        else:
            pagina_inicio()
    except Exception as e:
        st.session_state.token = None
        st.session_state.usuario = None
        st.session_state.pagina = 'inicio'
        st.error("La sesión ha expirado o se perdió la conexión con la base de datos. Por favor inicia sesión nuevamente.")
        if st.button("Iniciar sesión de nuevo"):
            st.session_state.pagina = 'login'
            st.rerun()

if __name__ == "__main__":
    main()
