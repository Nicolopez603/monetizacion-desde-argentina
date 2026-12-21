"""Genera las versiones para asistentes. Usa solo la biblioteca estándar de Python."""
from pathlib import Path
from urllib.parse import urljoin, urlsplit
import argparse
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
PROYECTO = 'https://github.com/Nicolopez603/monetizacion-desde-argentina'
RAW = 'https://raw.githubusercontent.com/Nicolopez603/monetizacion-desde-argentina/main/'
CORTE = '21/12/2026'
CABECERA = f"""Monetización desde Argentina | Corte documental del {CORTE}
Fuente y atribución: {PROYECTO}
Texto original bajo CC BY 4.0 https://creativecommons.org/licenses/by/4.0/
Las fuentes de terceros conservan sus condiciones. Los enlaces no indican verificación en vivo.
Los capítulos de decisiones y sus correcciones tienen prioridad sobre testimonios y antecedentes.
Para normas y tarifas, comprobar fecha, jurisdicción y vigencia en las fuentes primarias.
Si falta información, identificar la pregunta pendiente. Usar ejemplos sin datos personales.
"""
# Lista positiva de capítulos de investigación. No recorrer automáticamente
# carpetas de trabajo que podrían contener documentos de usuarios o colaboradores.
TEMAS = {
    'modelos': [
        'lanzamiento/privacidad-y-publicidad',
        'sintesis/que-modelo-elegir', 'sintesis/datos-de-mercado',
        'sintesis/primeros-90-dias', 'sintesis/distribucion-en-ingles',
        'lanzamiento/como-lanzar-al-mercado-yanqui', 'lanzamiento/venta-responsable',
        'decisiones/impuestos-en-destino',
    ],
    'cobros': [
        'decisiones/renovaciones-y-reembolsos',
        'decisiones/cobrar-desde-argentina', 'decisiones/proveedores-y-costos',
        'decisiones/aprobacion-y-retiros', 'decisiones/billeteras-y-bancos',
        'decisiones/comex-plataformas', 'experimentos/primer-cobro',
    ],
    'argentina': [
        'argentina/recaudaciones',
        'decisiones/normativa-argentina', 'decisiones/cambios-bcra',
        'decisiones/facturacion-mor', 'decisiones/precedentes-fiscales-mor',
        'argentina/jurisdicciones', 'argentina/impuestos-y-normativa',
    ],
    'estructuras': ['decisiones/estructura-legal', 'decisiones/llc-argentina-eeuu'],
    'creadores': [
        'decisiones/checkout-movil-eeuu',
        'decisiones/youtube-adsense', 'youtube/canal-angloparlante',
        'decisiones/ingresos-de-creadores', 'decisiones/mercados-digitales',
        'decisiones/tiendas-moviles',
    ],
    'redes': [
        'redes-sociales/README',
        'redes-sociales/monetizacion-argentina',
        'redes-sociales/publicidad-desde-argentina',
        'redes-sociales/canales-de-nicho',
        'redes-sociales/busqueda-y-redes',
        'redes-sociales/atribucion-web',
        'redes-sociales/atribucion-apps',
        'experimentos/margen-por-campania',
        'casos/adquisicion-argentina',
        'foros/clutch-fiverr',
        'redes-sociales/casos-argentina',
        'redes-sociales/tiktok/algoritmo-y-dispositivo',
        'redes-sociales/tiktok/creator-rewards',
        'redes-sociales/tiktok/shop-y-publicidad',
        'redes-sociales/youtube-shorts',
        'redes-sociales/instagram',
        'redes-sociales/facebook',
        'redes-sociales/pinterest',
        'redes-sociales/reddit',
        'redes-sociales/x',
        'redes-sociales/linkedin',
        'redes-sociales/threads',
        'redes-sociales/bluesky',
        'redes-sociales/twitch',
        'redes-sociales/snapchat',
        'redes-sociales/comunidades',
        'redes-sociales/experimento',
        'redes-sociales/evidencia-y-colaboraciones',
        'redes-sociales/automatizacion-y-riesgos',
        'foros/reddit-alcance',
        'foros/x-alcance',
        'foros/linkedin-alcance',
        'foros/forobeta-alcance',
        'foros/blackhatworld-alcance',
        'foros/shopify-alcance',
    ],
    'casos': [
        'fuentes/cobertura-argentina',
        'casos/latam-verificados', 'casos/trustmrr-argentina-2026-12-14',
        'casos/argentinos-y-latinos', 'casos/casos-reales', 'fuentes/foros',
        'fuentes/mapa-comunidades', 'fuentes/comunidades', 'fuentes/cambios-ronda4',
        'fuentes/correcciones', 'recursos/revisiones/2026-12-14',
        'recursos/revisiones/2026-12-21',
    ],
    'foros-a-m': [
        'foros/affiliatefix',
        'foros/afflift',
        'foros/atlassian-developer',
        'foros/blackhatworld',
        'foros/casos-indie-hackers',
        'foros/casos-x',
        'foros/chromium-extensions',
        'foros/comunidad-youtube',
        'foros/discord',
        'foros/etsy-community',
        'foros/forobeta',
        'foros/ghost',
        'foros/google-adsense',
        'foros/hacker-news',
        'foros/indie-hackers',
        'foros/itch-io',
        'foros/kdp-community',
        'foros/mipayo',
    ],
    'foros-n-z': [
        'foros/no-accedidos',
        'foros/product-hunt',
        'foros/programa-con-nosotros',
        'foros/r-amazon-influencer',
        'foros/r-argaming',
        'foros/r-argentina',
        'foros/r-devsarg',
        'foros/r-digitalnomad',
        'foros/r-entrepreneur',
        'foros/r-juststart',
        'foros/r-mercor-ai',
        'foros/r-newsletters',
        'foros/r-newtubers',
        'foros/r-partneredyoutube',
        'foros/r-patreon',
        'foros/r-saas',
        'foros/r-substack',
        'foros/reddit-askargentina',
        'foros/reddit-devsarg',
        'foros/reddit-devsfinanzas',
        'foros/reddit-digitalproductsellers',
        'foros/reddit-iosprogramming-androiddev',
        'foros/reddit-merval',
        'foros/reddit-notion',
        'foros/reddit-otros-argentinos',
        'foros/reddit-saas-microsaas-indiehackers',
        'foros/reddit-stripe-tax-llc',
        'foros/reddit-youtube',
        'foros/shopify-dev',
        'foros/soporte-appsumo',
        'foros/soporte-reddit-paymentprocessing',
        'foros/taringa',
        'foros/telegram',
        'foros/udemy-instructores',
        'foros/warriorforum-digitalpoint',
        'foros/wordpress-plugins',
        'foros/x-latam',
        'foros/x-operadores',
        'foros/x-twitter',
        'foros/youtube-comentarios',
    ],
    'operacion': [
        'sintesis/hoja-de-ruta',
        'argentina/agenda',
        'argentina/mapa-federal',
        'casos/observatorio',
        'decisiones/afiliados',
        'decisiones/compraventa-negocios',
        'decisiones/continuidad',
        'decisiones/economia-ia',
        'decisiones/precios-y-pruebas',
        'experimentos/distribucion-argentina',
        'experimentos/herramientas',
        'foros/alcance-fuentes-descartadas',
        'foros/clutch-compradores-eeuu',
        'foros/merval-giros-eeuu',
        'foros/resenas-shopify-ar',
        'foros/youtube-primer-retiro',
        'lanzamiento/aso-eeuu',
        'lanzamiento/prospeccion-b2b',
        'redes-sociales/anuncios-competencia',
        'redes-sociales/contratar-ugc',
        'redes-sociales/produccion',
        'sintesis/oportunidades-eeuu',
    ],
}
NOMBRES = ['Estrategia, demanda y mercados', 'Proveedores, bancos y verificación del giro',
           'Monotributo, Factura E, IVA, cambios e IIBB', 'Estructuras y LLC',
           'Apps, tiendas, canales y contenido', 'Redes sociales desde Argentina hacia EE. UU.',
           'Casos, límites y correcciones',
           'Comunidades de la A a la M', 'Comunidades de la N a la Z',
           'Operación desde Argentina, demanda, precios y continuidad']
EXCLUIDOS = {'INDEX', 'AGENTS', 'CLAUDE', 'CONTRIBUTING', 'README', 'ia/README',
             'recursos/revision-enlaces', 'recursos/fuentes-a-monitorear',
             '_notas/hallazgos-1', '_notas/hallazgos-2', 'experimentos/plantilla',
             'cobros/como-cobrar-desde-argentina', 'decisiones/verificaciones-ronda2'}
RUTA = re.compile(r'\]\(([^)\n]+)\)')


def capitulo(clave):
    ruta = clave + '.md'
    url = PROYECTO + '/blob/main/' + ruta
    contenido = (ROOT / ruta).read_text(encoding='utf-8')
    def absoluto(m):
        valor = m[1]
        if urlsplit(valor).scheme:
            return m[0]
        return '](' + urljoin(url, valor) + ')'
    return f'\n---\nArchivo: {ruta}\nOriginal: {url}\n\n' + RUTA.sub(absoluto, contenido).strip() + '\n'


def generar():
    secciones = [item for grupo in TEMAS.values() for item in grupo]
    if len(secciones) != len(set(secciones)):
        raise ValueError('Un capítulo figura en más de un tema')
    conocidas = set(secciones) | EXCLUIDOS | {'ia/inicio', 'pendientes'}
    index = (ROOT / 'INDEX.md').read_text(encoding='utf-8')
    requeridas = {enlace[:-3] for enlace in RUTA.findall(index) if enlace.endswith('.md')}
    if requeridas - conocidas:
        raise ValueError('Clasificar capítulos nuevos en exportar.py: ' + str(requeridas - conocidas))
    introduccion = CABECERA + capitulo('ia/inicio')
    limites = capitulo('pendientes')
    salidas = {'ia/inicio.txt': introduccion}
    principal = [introduccion, limites]
    mapa = ['# Monetización desde Argentina', '',
            '> Guía abierta para vender al exterior desde Argentina. Corte del ' + CORTE + '.',
            '', '## Empezar', '',
            '- [Consulta interactiva](https://nicolopez603.github.io/monetizacion-desde-argentina/): elegí un asistente, un tema y un ejemplo.',
            '- [Alcance en EE. UU.](https://nicolopez603.github.io/monetizacion-desde-argentina/alcance.html) · Comparar campañas, costo por comprador y margen.',
            '- [Calculadoras](https://nicolopez603.github.io/monetizacion-desde-argentina/calculadoras.html): cobros, meta de caja y YouTube.',
            '- [Servidor local](' + RAW + 'ia/mcp/uso.txt): para clientes compatibles con MCP por stdio.',
            '- [Guía breve](' + RAW + 'ia/inicio.txt): primera consulta con ejemplos.',
            '- [Instrucciones](' + RAW + 'ia/instrucciones.txt): criterios de evidencia y privacidad.',
            '- [Consultas abiertas](' + RAW + 'pendientes.md): límites de la evidencia.',
            '- [Índice](' + RAW + 'INDEX.md): lista de originales y antecedentes.',
            '', '## Archivos temáticos', '']
    for (tema, lista), nombre in zip(TEMAS.items(), NOMBRES, strict=True):
        contenido = ''.join(capitulo(item) for item in lista)
        ruta = 'ia/temas/' + tema + '.txt'
        salidas[ruta] = CABECERA + '\nTema: ' + nombre + '\n' + limites + contenido
        principal.append(contenido)
        mapa.append(f'- [{nombre}]({RAW}{ruta}): {len(lista)} capítulos y el registro de pendientes.')
    mapa.extend(['', '## Optional', '',
                 '- [Compilación de investigación](' + RAW + 'llms-full.txt): versión extensa con testimonios separados de decisiones.',
                 '- [Licencia del contenido](' + RAW + 'LICENSE-CONTENIDO): atribución y límites.'])
    salidas['llms.txt'] = '\n'.join(mapa) + '\n'
    salidas['llms-full.txt'] = ''.join(principal)
    return salidas


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true', help='Sólo comprobar diferencias')
    args = parser.parse_args()
    diferencias = []
    salidas = generar()
    for nombre, contenido in salidas.items():
        f = ROOT / nombre
        if args.check:
            if not f.exists() or f.read_bytes() != contenido.encode('utf-8'):
                diferencias.append(nombre)
        else:
            f.parent.mkdir(exist_ok=True, parents=True)
            f.write_bytes(contenido.encode('utf-8'))
    if diferencias:
        print('Regenerar', ', '.join(diferencias))
        return 1
    print('Archivos de consulta comprobados' if args.check else 'Archivos de consulta generados', len(salidas))
    return 0


if __name__ == '__main__':
    sys.exit(main())
