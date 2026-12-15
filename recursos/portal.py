"""Compila el selector de consultas de docs/ sin descargar datos ni usar APIs."""
import argparse
from pathlib import Path
import json
from exportar import ROOT, CORTE, generar


def salida():
    fuentes = generar()
    recursos = ROOT / 'recursos'
    plantilla = (recursos / 'consulta.html.in').read_text(encoding='utf-8')
    temas = json.loads((recursos / 'consultas.json').read_text(encoding='utf-8'))
    datos = {'ia/instrucciones.txt': (ROOT / 'ia/instrucciones.txt').read_text(encoding='utf-8')}
    for nombre, ficha in temas.items():
        archivo = ficha['file']
        if not archivo.startswith('ia/') or archivo not in fuentes or not ficha['samples']:
            raise ValueError(f'Tema no válido: {nombre}')
        datos[archivo] = fuentes[archivo]

    def insertar(valor):
        return json.dumps(valor, ensure_ascii=False, separators=(',', ':')).replace('<', r'\u003c')

    web = plantilla.replace('@@FECHA@@', CORTE).replace('@@PREGUNTAS@@', insertar(temas))
    return {'index.html': web.replace('@@ARCHIVOS@@', insertar(datos)), 'llms.txt': fuentes['llms.txt']}


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true')
    args = parser.parse_args()
    for archivo, texto in salida().items():
        ruta = ROOT / 'docs' / archivo
        if args.check:
            if not ruta.exists() or ruta.read_bytes() != texto.encode():
                raise SystemExit('Regenerar ' + archivo)
        else:
            ruta.parent.mkdir(exist_ok=True)
            ruta.write_bytes(texto.encode())
    print('Portal para asistentes listo.')
