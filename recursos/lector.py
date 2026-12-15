"""Genera la guía consultable sin conexión con Python y Pandoc.

Procesa sólo los documentos del índice. Los enlaces a archivos de datos y
recursos externos se abren en el navegador cuando la persona los selecciona.
"""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.parse import urlsplit
import html
import json
import posixpath
import re
import subprocess

ROOT = Path(__file__).resolve().parents[1]
PROYECTO = 'https://github.com/Nicolopez603/monetizacion-desde-argentina'
URL = PROYECTO + '/blob/main/'
ETIQUETAS = {'[Hecho-oficial]': 1, '[Verificado por pago]': 2,
             '[Autorreportado]': 3, '[Cálculo propio]': 4,
             '[Secundario]': 0, '[Hipótesis]': 0}


def render(ruta):
    archivo = (ROOT / ruta).resolve()
    if ROOT not in archivo.parents or not archivo.is_file():
        raise ValueError('Archivo fuera de la guía: ' + ruta)
    contenido = subprocess.check_output(
        ['pandoc', '-f', 'gfm-raw_html-tex_math_dollars', '-t', 'html5',
         '--wrap=none', str(archivo)], text=True)

    def enlace(m):
        destino = html.unescape(m[1])
        esquema = urlsplit(destino).scheme
        if not esquema:
            base, _, parte = destino.partition('#')
            nombre = posixpath.normpath(posixpath.join(posixpath.dirname(ruta), base)) if base else ruta
            if nombre.endswith('.md') or nombre == 'guia.html':
                clave = 'README.md' if nombre == 'guia.html' else nombre
                return '<a href="#' + html.escape(clave + ('~' + parte if parte else '')) + '"'
            # Abrir las herramientas desde el ZIP de la misma edición.
            if nombre in {'docs/herramientas.html', 'docs/saas.html', 'docs/alcance.html',
                          'docs/calculadoras.html', 'docs/index.html', 'ia/temas/operacion.txt'}:
                destino = nombre + ('#' + parte if parte else '')
            else:
                destino = URL + nombre
        elif esquema not in ('https', 'http'):
            raise ValueError('Enlace no admitido en ' + ruta)
        return '<a target="_blank" rel="noopener noreferrer" href="' + html.escape(destino) + '"'

    contenido = re.sub(r'<a href="([^"]+)"', enlace, contenido)
    contenido = contenido.replace('<table>', '<div class="sheet"><table>').replace('</table>', '</table></div>')
    for etiqueta, tipo in ETIQUETAS.items():
        contenido = contenido.replace(etiqueta, f'<span class="tag t{tipo}">{etiqueta}</span>')
    titulo = re.search(r'<h1.*?>(.*?)</h1>', contenido)
    titulo = html.unescape(re.sub(r'<[^>]*>', '', titulo[1])) if titulo else ruta
    return ruta, dict(t=titulo, b=contenido)


def main():
    indice = (ROOT / 'INDEX.md').read_text(encoding='utf-8')
    rutas = sorted({'INDEX.md'} | set(re.findall(r'\]\(([-\w./]+\.md)\)', indice)))
    with ThreadPoolExecutor(max_workers=5) as pool:
        articulos = dict(pool.map(render, rutas))
    for clave, articulo in articulos.items():
        for href in re.findall(r'href="#([^"]+)"', articulo['b']):
            nombre, _, ancla = href.partition('~')
            if nombre not in articulos or ancla and ('id="' + ancla + '"') not in articulos[nombre]['b']:
                raise ValueError('Enlace interno inválido en ' + clave + ': ' + href)
    plantilla = (ROOT / 'recursos/lector.html.in').read_text(encoding='utf-8')
    datos = json.dumps(articulos, ensure_ascii=False).replace('<', r'\u003c')
    salida = plantilla.replace('@@NUMERO@@', str(len(rutas))).replace('@@RESEARCH@@', datos)
    (ROOT / 'guia.html').write_text(salida, encoding='utf-8')
    print('Guía generada con', len(articulos), 'artículos.')


if __name__ == '__main__':
    main()
