"""Valida el índice y los enlaces del repositorio sin consultas de red.

Desde la raíz del proyecto se ejecuta con python3 recursos/validar.py.
Admite las rutas relativas, tablas, encabezados y enlaces Markdown en línea
que se usan en esta edición. No comprueba destinos HTTP ni vigencia jurídica.
"""
from pathlib import Path
from urllib.parse import unquote, urlsplit
import re
import sys

RAIZ = Path(__file__).resolve().parents[1]
INDICE = RAIZ / 'INDEX.md'
REGISTRO = RAIZ / 'recursos' / 'revision-enlaces.md'
ENLACE = re.compile(r'\]\(([^)\n]+)\)')
URL_SUELTA = re.compile(r'(?<!\()(?:https?://)[^\s\[\]<>()\x60]+')

def ancla(titulo):
    limpio = re.sub(r'\[([^]]+)\]\([^)]*\)', r'\1', titulo)
    return re.sub(r'[^\w\s-]', '', limpio.lower().strip()).replace(' ', '-')

def auditar():
    datos = {f: f.read_text(encoding='utf-8') for f in RAIZ.rglob('*.md')
             if not set(f.relative_to(RAIZ).parts) & {'.git', 'node_modules', '.venv'}}
    cabeceras = {f: {ancla(t) for t in re.findall(r'^#{1,6}\s+(.+)', s, re.M)}
                 for f, s in datos.items()}
    errores = []
    destinos = set()
    referencias = 0
    for archivo, contenido in sorted(datos.items()):
        nombre = archivo.relative_to(RAIZ).as_posix()
        if archivo != INDICE and '(' + nombre + ')' not in datos.get(INDICE, ''):
            errores.append(nombre + ' no está en INDEX.md')
        columnas = None
        bloque = False
        for i, linea in enumerate(contenido.splitlines(), 1):
            if linea.startswith(('\x60' * 3, '~~~')):
                bloque = not bloque
            if bloque:
                continue
            lugar = f'{nombre}, línea {i}'
            if linea.startswith('|'):
                n = len(re.split(r'(?<!\\)\|', linea))
                if columnas is not None and n != columnas:
                    errores.append(lugar + ' tiene una cantidad de columnas distinta')
                columnas = n
            else:
                columnas = None
            for destino in ENLACE.findall(linea):
                uri = urlsplit(destino)
                if uri.scheme in {'https', 'http'}:
                    if not uri.hostname or ' ' in destino or '…' in destino:
                        errores.append(lugar + ' contiene URL incompleta')
                    destinos.add(destino)
                    continue
                if uri.scheme:
                    errores.append(lugar + ' usa esquema no admitido ' + uri.scheme)
                    continue
                referencias += 1
                objetivo = (archivo.parent / unquote(uri.path)).resolve() if uri.path else archivo
                if objetivo != RAIZ and RAIZ not in objetivo.parents:
                    errores.append(lugar + ' sale del proyecto')
                elif not objetivo.is_file():
                    errores.append(lugar + ' apunta a archivo ausente ' + destino)
                elif uri.fragment and unquote(uri.fragment) not in cabeceras.get(objetivo, set()):
                    errores.append(lugar + ' apunta a sección ausente ' + destino)
            if archivo != REGISTRO:
                destinos.update(u.rstrip(',.:"»*;…') for u in URL_SUELTA.findall(linea))
    registro = datos.get(REGISTRO, '').split('## Archivo de las rondas originales')[0]
    referenciados = set(ENLACE.findall(registro))
    for destino in sorted(destinos - referenciados):
        errores.append('Revisar y registrar ' + destino)
    print(f'{len(datos)} Markdown | {referencias} enlaces internos | {len(destinos)} URL externas')
    for mensaje in errores:
        print(mensaje)
    return 1 if errores else 0

if __name__ == '__main__':
    sys.exit(auditar())
