"""Genera la aplicación estática sin red a partir de cinco conjuntos revisados."""
import argparse
import datetime
import json
from pathlib import Path
from urllib.parse import urlsplit

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
OUT = ROOT / 'docs' / 'herramientas.html'
FIELDS = {
    'oportunidades': 'id nicho cliente demanda competencia prueba riesgo url urlCompetencia',
    'gestores': 'plataforma marcas plan mensual condiciones url',
    'agenda': 'fecha area tipo titulo detalle url',
    'radar': 'entidad tema base control url',
    'casos': 'id canal producto fecha argentina eeuu evidencia falta url etapa'
}


def build():
    docs = '\n'.join(f.read_text(encoding='utf8') for f in ROOT.rglob('*.md')
                     if f.name != 'revision-enlaces.md' and '.git' not in f.parts)
    data = {}
    for key, fields in FIELDS.items():
        path = HERE / ('casos-ar.json' if key == 'casos' else key + '.json')
        rows = data[key] = json.loads(path.read_text(encoding='utf8'))
        if not isinstance(rows, list) or not rows:
            raise ValueError(path)
        for i, row in enumerate(rows, 1):
            if set(fields.split()) != set(row):
                raise ValueError((path, i, list(row)))
            for k, v in row.items():
                if k in ('mensual', 'marcas'):
                    if k == 'mensual' and v is None:
                        continue
                    if type(v) not in (float, int) or v < 0:
                        raise ValueError((path, i, k))
                    continue
                if not isinstance(v, str) or not v.strip():
                    raise ValueError((path, i, k))
                if k.startswith('url'):
                    u = urlsplit(v)
                    if (u.scheme != 'https' or not u.hostname or u.username or
                            any(c.isspace() for c in v) or v not in docs):
                        raise ValueError(f'URL inválida o sin referencia en capítulos: {v}')
            if key in ('agenda', 'casos'):
                datetime.date.fromisoformat(row['fecha'])
            if key == 'agenda' and any(row[k] not in docs for k in ('titulo', 'detalle')):
                raise ValueError(f'Fechas sin sincronizar en agenda.md: {row["titulo"]}')
            if key == 'casos' and row['etapa'] not in ('audiencia', 'contacto', 'venta', 'pago', 'banco'):
                raise ValueError((path, i, 'etapa'))
    for key, fields in [('agenda', ['fecha', 'area', 'titulo']), ('casos', ['id']),
                        ('oportunidades', ['id']), ('gestores', ['plataforma', 'marcas']),
                        ('radar', ['entidad', 'tema'])]:
        ids = [tuple(r[k] for k in fields) for r in data[key]]
        if len(ids) != len(set(ids)):
            raise ValueError(f'Fila duplicada en {key}')
    plans = data['gestores']
    if any({r['marcas'] for r in plans if r['plataforma'] == name} != {1, 5, 10}
           for name in {r['plataforma'] for r in plans}):
        raise ValueError('Faltan tamaños de equipo')
    text = json.dumps(data, ensure_ascii=False, allow_nan=False, separators=(',', ':'))
    html = (HERE / 'herramientas.html.in').read_text(encoding='utf8')
    js = (HERE / 'herramientas.js').read_text(encoding='utf8')
    if html.count('@@BASE@@') != 1 or html.count('// @@LOGICA@@') != 1 or '</script' in js.lower():
        raise ValueError('Revisar marcadores de la plantilla')
    html = html.replace('// @@LOGICA@@', js.rstrip()).replace('@@BASE@@', text.replace('<', r'\u003c'))
    print(', '.join(f'{len(v)} {k}' for k, v in data.items()))
    return html


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--check', action='store_true')
    result = build()
    if parser.parse_args().check:
        if not OUT.exists() or OUT.read_text(encoding='utf8') != result:
            raise SystemExit('Regenerá con python3 recursos/herramientas.py')
    else:
        OUT.write_text(result, encoding='utf8')
