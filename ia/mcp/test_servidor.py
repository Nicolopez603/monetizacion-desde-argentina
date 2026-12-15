"""Prueba reproducible del proceso por entrada y salida estándar. Sin conexión."""
import json
from pathlib import Path
import re
import runpy
import shutil
import subprocess
import sys
import tempfile
import unittest

SCRIPT = Path(__file__).resolve().with_name("servidor.py")
RAIZ = SCRIPT.parents[2]
META = {"io.modelcontextprotocol/protocolVersion": "2026-07-28",
        "io.modelcontextprotocol/clientCapabilities": {}}


def proceso(archivo, solicitudes):
    entrada = "".join(i+"\n" if isinstance(i, str) else json.dumps(i)+"\n" for i in solicitudes)
    return subprocess.run([sys.executable, "-I", "-B", str(archivo)], input=entrada,
                          text=True, encoding="utf-8", capture_output=True, timeout=20)


def pedir(metodo, **params):
    return {"jsonrpc": "2.0", "method": metodo, "id": 1, "params": params}


def herramienta(nombre, **args):
    return pedir("tools/call", _meta=META, name=nombre, arguments=args)


class Pruebas(unittest.TestCase):
    def consultar(self, *mensajes, script=SCRIPT):
        for i, req in enumerate(mensajes):
            if isinstance(req, dict) and "id" in req:
                req["id"] = i
        proc = proceso(script, mensajes)
        self.assertEqual(proc.returncode, 0, proc.stderr)
        self.assertFalse(proc.stderr)
        return [json.loads(linea) for linea in proc.stdout.splitlines()]

    def test_cobertura(self):
        dato = runpy.run_path(str(SCRIPT))
        indice = (RAIZ / "INDEX.md").read_text(encoding="utf-8")
        perfiles = set(re.findall(r"\]\(([-\w./]+\.md)\)", indice)) | {"INDEX.md"}
        self.assertEqual(perfiles, dato["PUBLICOS"])
        self.assertEqual(set(dato["Guia"]().docs), perfiles)

    def test_protocolo_moderno(self):
        respuestas = self.consultar(pedir("server/discover", _meta=META), pedir("tools/list", _meta=META),
                                    pedir("ping", _meta=META))
        for i, res in enumerate(respuestas):
            self.assertEqual(res["id"], i)
            self.assertEqual(res["result"]["resultType"], "complete")
        self.assertIn("2026-07-28", respuestas[0]["result"]["supportedVersions"])
        self.assertEqual([f["name"] for f in respuestas[1]["result"]["tools"]], ["buscar_guia", "leer_capitulo"])

    def test_inicializacion_legacy(self):
        res = self.consultar(pedir("initialize", protocolVersion="2025-11-25", capabilities={},
                                    clientInfo={"name": "test", "version": "1"}),
                            {"jsonrpc": "2.0", "method": "notifications/initialized"},
                            pedir("tools/list"), pedir("tools/call", name="buscar_guia", arguments={"consulta":"RPM"}))
        self.assertEqual([i["id"] for i in res], [0, 2, 3])
        self.assertEqual(res[0]["result"]["protocolVersion"], "2025-11-25")
        self.assertFalse(res[-1]["result"]["isError"])

    def test_preguntas(self):
        casos = [("¿Cómo facturo lo que cobro por Paddle?", "facturacion-mor"),
                 ("FACTURA E", "facturacion-mor"), ("retención youtube", "youtube-adsense"),
                 ("20 dias habiles", "cambios-bcra"), ("Formulario 5472", "llc-argentina-eeuu"),
                 ("MONOTRIBUTO servicios", "normativa-argentina")]
        res = self.consultar(*(herramienta("buscar_guia", consulta=q, limite=1) for q, _ in casos))
        self.assertEqual(len(res), len(casos))
        for (_, tema), resp in zip(casos, res):
            datos = json.loads(resp["result"]["content"][0]["text"])
            self.assertFalse(datos["verificacion_en_vivo"])
            self.assertEqual(len(datos["resultados"]), 1)
            item = datos["resultados"][0]
            self.assertEqual(item["archivo"], "decisiones/"+tema+".md")
            self.assertTrue(item["seccion"])
            self.assertTrue(item["fuentes_del_pasaje"])

    def test_captacion_y_conciliacion(self):
        casos = [
            ("Metricool Zernio", "redes-sociales/produccion"),
            ("mapa federal provincias", "argentina/mapa-federal"),
            ("UGC JoinBrands", "redes-sociales/contratar-ugc"),
            ("costo inferencia tokens", "decisiones/economia-ia"),
            ("flippa compraventa", "decisiones/compraventa-negocios"),
            ("observatorio", "casos/observatorio"),
            ("ASO variantes", "lanzamiento/aso-eeuu"),
            ("Search Console perfiles", "redes-sociales/busqueda-y-redes"),
            ("Play Billing Lab instalaciones", "redes-sociales/atribucion-apps"),
            ("GA4 UTM Paddle", "redes-sociales/atribucion-web"),
            ("Programas Gifts Medium", "redes-sociales/monetizacion-argentina"),
            ("Pauta en Meta", "redes-sociales/publicidad-desde-argentina"),
            ("GitHub Sponsors", "redes-sociales/canales-de-nicho"),
            ("margen campañas", "experimentos/margen-por-campania"),
            ("checkout externo Google Play", "decisiones/checkout-movil-eeuu"),
            ("ingreso recurrente Polar mora", "decisiones/renovaciones-y-reembolsos"),
            ("SIRCREB SIRCUPA", "argentina/recaudaciones"),
            ("COPPA CCPA", "lanzamiento/privacidad-y-publicidad"),
            ("cobertura pendientes", "fuentes/cobertura-argentina"),
        ]
        respuestas = self.consultar(*(herramienta("buscar_guia", consulta=q, limite=1) for q, _ in casos))
        self.assertEqual(len(respuestas), len(casos))
        for (q, ruta), res in zip(casos, respuestas):
            datos = json.loads(res["result"]["content"][0]["text"])
            self.assertFalse(datos["verificacion_en_vivo"])
            self.assertEqual(datos["resultados"][0]["archivo"], ruta + ".md", q)

    def test_distribucion_argentina(self):
        casos = [("TikTok eSIM reloj", "tiktok/algoritmo-y-dispositivo"),
                 ("TikTok shop ads", "tiktok/shop-y-publicidad"),
                 ("Creator Rewards efectos", "tiktok/creator-rewards"),
                 ("YouTube Shorts YPP 2027", "youtube-shorts"),
                 ("WhatsApp Telegram Discord", "comunidades")]
        respuestas = self.consultar(*(herramienta("buscar_guia", consulta=q, limite=1) for q, _ in casos))
        self.assertEqual(len(respuestas), len(casos))
        for (_, archivo), res in zip(casos, respuestas):
            resultado = json.loads(res["result"]["content"][0]["text"])["resultados"][0]
            self.assertEqual(resultado["archivo"], "redes-sociales/" + archivo + ".md")
            self.assertTrue(resultado["seccion"])

    def test_lectura(self):
        res, = self.consultar(herramienta("leer_capitulo", archivo="decisiones/facturacion-mor.md", desde=1, lineas=4))
        datos = json.loads(res["result"]["content"][0]["text"])
        self.assertEqual(datos["siguiente"], 5)
        self.assertIn("Paddle", datos["texto"])

    def test_limites_y_rutas(self):
        casos = [herramienta("leer_capitulo", archivo=s)
                 for s in ["../../privado.md", "/etc/passwd", "ia/instrucciones.txt", "README.md/..",
                           "https://example.org/", "README.md\x00", "archivo.md", False]]
        casos += [herramienta("buscar_guia", consulta="x", limite=True),
                  herramienta("leer_capitulo", archivo="INDEX.md", desde=0),
                  herramienta("leer_capitulo", archivo="INDEX.md", lineas=61),
                  herramienta("buscar_guia", consulta="a"*301), herramienta("buscar_guia", ruta="..")]
        res = self.consultar(*casos)
        self.assertEqual(len(res),len(casos))
        self.assertTrue(all(x["result"]["isError"] for x in res))

    def test_json(self):
        res = self.consultar("{", pedir("server/discover", _meta={}),
                            pedir("tools/list", _meta={"io.modelcontextprotocol/protocolVersion": "desconocido"}),
                            pedir("tools/call", _meta=META, name="otra"), pedir("ping", _meta=META))
        self.assertEqual([r["error"]["code"] for r in res[:-1]], [-32700, -32602, -32022, -32602])
        self.assertIn("result",res[-1])

    def test_archivo_fuera_de_lista(self):
        with tempfile.TemporaryDirectory() as tmp:
            base = Path(tmp)
            script = base/"ia"/"mcp"/"servidor.py"
            script.parent.mkdir(parents=True)
            shutil.copyfile(SCRIPT, script)
            (base/"INDEX.md").write_text("[x](extra.md)", encoding="utf-8")
            (base/"extra.md").write_text("fuera", encoding="utf-8")
            res, = self.consultar(herramienta("leer_capitulo", archivo="extra.md"), script=script)
            self.assertTrue(res["result"]["isError"])
            (base/"INDEX.md").write_text("[x](README.md)", encoding="utf-8")
            try:
                (base/"README.md").symlink_to(base/"extra.md")
            except OSError:
                self.skipTest("El sistema no admite crear enlaces simbólicos")
            proc = proceso(script, [herramienta("leer_capitulo", archivo="README.md")])
            self.assertNotEqual(proc.returncode, 0)
            self.assertFalse(proc.stdout)
            self.assertNotIn(str(base), proc.stderr)


if __name__ == "__main__":
    unittest.main()
