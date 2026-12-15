# Cómo contribuir a la guía

¿Cambió una comisión o una norma? Abrí un issue o un pull request con el archivo, la frase afectada, la nueva evidencia y la fecha. Una experiencia fallida documentada también ayuda.

## Qué tiene que incluir un aporte

- País del proveedor y país del comprador, tipo de operación y mes. No incluyas datos que permitan identificar a clientes o titulares.
- URL primaria pública y fecha de consulta. Si la vigencia difiere, anotá ambas.
- Etiqueta de evidencia siguiendo el [método](AGENTS.md). Para números calculados, incluí fórmula, moneda, redondeo y conceptos excluidos. Para foros aclará si hay promoción, referidos o interés comercial.
- Qué conclusión cambia y cuál queda pendiente. Si hay un conflicto, preservá el antecedente y señalá cuál tiene vigencia actual.

No subas documentación privada, historias clínicas, claves, CUIT, domicilios, facturas, capturas bancarias, datos de clientes ni transcripciones de comunidades cerradas. Trabajá con datos ficticios o agregados que no permitan identificar personas. Los commits son públicos. Comprobá antes la identidad y el correo configurados en Git.

## Reproducir la edición

Los capítulos Markdown son la fuente. Modificá los originales. Para sumar un capítulo, agregalo al índice y al listado de temas de `recursos/exportar.py` si debe incluirse en la versión para asistentes. Mantené las referencias externas en el [registro](recursos/revision-enlaces.md). El listado explícito de archivos evita exportar notas locales.

Para un nuevo capítulo verificá además la lista explícita `PUBLICOS` de `ia/mcp/servidor.py`. Incorporalo únicamente si fue revisado para publicarse. Los ejemplos del selector se editan en `recursos/consultas.json` y su diseño en `recursos/consulta.html.in`. No edites a mano la página generada `docs/index.html`. Los parámetros comerciales de la calculadora se mantienen en `docs/calculadoras.html`. Si cambian, revisar los ejemplos básicos del lector en `recursos/lector.html.in` y el alcance de cada fórmula.

Desde la raíz, con Python 3.10 o posterior y Node.js 20 o posterior para las pruebas, ejecutá lo siguiente.

```sh
python3 recursos/exportar.py
python3 recursos/exportar.py --check
python3 recursos/portal.py
python3 recursos/portal.py --check
python3 recursos/validar.py
python3 -I -B ia/mcp/test_servidor.py
node pruebas/test-consulta.cjs
node pruebas/test-alcance.cjs
node pruebas/test-calculadoras.cjs docs/calculadoras.html
```

Para regenerar también la guía interactiva instalá Pandoc y ejecutá `python3 recursos/lector.py`. Abrí `guia.html` en el navegador y probá la [consulta de control](ia/README.md). Los controles locales no verifican automáticamente sitios externos ni vigencia normativa.

## Reutilización

El [código](LICENSE) se publica con MIT. El [contenido editorial original](LICENSE-CONTENIDO) se publica bajo [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es). Al contribuir, compartí sólo material que tengas derecho a distribuir bajo esas condiciones. Citá las fuentes externas y resumí sus aportes con tus palabras. Las marcas y obras ajenas conservan sus derechos.
