from setuptools import setup, find_packages

setup(
    name='proyecto_buscador_recetas',
    version='1.0.0',
    packages=find_packages(),
    install_requires=[
        'streamlit',
        'psycopg2-binary',
        'bcrypt',
        'PyJWT',
        'python-dotenv',
    ],
    author='David_Mallou',
    description='Buscador de Recetas con Streamlit y PostgreSQL',
    include_package_data=True,
)

