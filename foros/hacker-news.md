# Hacker News: Show HN y riesgos de Stripe Atlas

**Pregunta que responde:** ¿cómo se lanza en HN y qué alertas da la comunidad sobre la ruta LLC + Stripe?

*Consultado el 14/12/2026 con la API de Algolia de HN y scraping con Context. *

## Reglas oficiales de Show HN [Hecho-oficial]

De las [reglas de Show HN](https://news.ycombinator.com/showhn.html):
- Tiene que ser algo que la gente pueda **probar**. Landings, newsletters, posts de blog y páginas de registro no califican.
- No publiques proyectos triviales o "one-offs generados rápido". Tenés que estar disponible para responder en el hilo.
- Idealmente, que se pueda probar **sin registro**.
- **No pidas upvotes** a amigos.

## Hilos leídos

| Hilo | Fecha | Dato observado | Límites |
|---|---|---|---|
| [What predicts Show HN front page success? (73k posts)](https://news.ycombinator.com/item?id=47986108) | ~may. 2026 | Análisis de 3 años de Show HN: los temas técnicos de nicho y el **open source** rinden más (13,9% de "viral rate" según el autor), "I built" rinde más que "We built", domingo al mediodía UTC (9:00 ART) y títulos con paréntesis. | Lo autorreporta un blog de terceros (wannalaunch) sobre un dataset de HF. No lo verifiqué. Un comentario recuerda que lo que más ayuda es respetar las reglas. |
| [Stripe closed my account – my LLC was registered using Stripe Atlas](https://news.ycombinator.com/item?id=47171407) | ~feb. 2026 | Revendedor de eSIM: Stripe le cerró la cuenta sin aviso y todos los cobros empezaron a rechazarse. Respuesta destacada: **riesgo de concentración**. Separá la entidad legal del procesador y tené un procesador de respaldo procesando algo de volumen. | Un caso, vertical de riesgo (eSIM). |
| [Ask HN: Using Stripe Atlas for a small side project?](https://news.ycombinator.com/item?id=44826798) | 07/08/2025 | "Lo usé dos veces, anda bien". "El problema es la contabilidad: empezá por un contador". | El autor vive en NYC. No es comparable con un no residente. |

## Búsquedas sin resultados útiles

- Algolia "non-US founder Stripe LLC Argentina" (comentarios desde 2025): 0 resultados.
- "Argentina" (stories desde 2025): solo macro y política (Milei, Tesoro de EE. UU.), nada de founders.

## Patrones y aplicación

1. [Hipótesis] Una herramienta que se pueda probar con una demo o código público permite evaluar el resultado antes de crear una cuenta. [Reglas de Show HN](https://news.ycombinator.com/showhn.html).
2. **No pongas todo en un solo proveedor.** Ver [cobros](../cobros/como-cobrar-desde-argentina.md).

## Un lanzamiento multicanal que no convirtió

**[Autorreportado] 08 y 09/02/2025.** El autor de [alt-generator.ai, plugin para WordPress](https://news.ycombinator.com/item?id=42930023), dice que superó los 300 visitantes únicos sin conversiones. Difundió en Product Hunt, Medium, X, HN y entre contactos. Luego identifica a agencias que gestionan sitios como compradores potenciales. El hilo mezcla canales y no informa duración, origen por visitante ni si conversión significa prueba o compra.

**[Hipótesis] 14/12/2026.** Contrastar la demo general con otra para una única tarea de agencia, por ejemplo revisar descripciones de imágenes de un catálogo en lote. Identificar por canal el uso de esa función, exportación del resultado y pago. Un mensaje de otro vendedor tras el lanzamiento no es validación de demanda. Ver [reglas de Show HN](https://news.ycombinator.com/showhn.html) y [canales especializados](../sintesis/distribucion-en-ingles.md).

## Cinco testimonios que permiten comparar modelos

**[Autorreportado] 18/12/2025, revisado el 14/12/2026.** Cuatro comentarios directos de [la consulta sobre proyectos que generan USD 500 por mes](https://news.ycombinator.com/item?id=46307973). Es una convocatoria dirigida a personas con resultados positivos. Los autores promocionan sus propios productos y no publican liquidaciones, residencia argentina ni desglose de compradores estadounidenses.

| Producto | Declaración y enlace individual | Qué separaría antes de usar la cifra |
|---|---|---|
| [NotebookLM Web Importer](https://news.ycombinator.com/item?id=46309632) | El autor dice haber creado en menos de un día una extensión que reducía varios pasos a uno, agregado funciones premium en julio y superado USD 500 mensuales. Declaró más de 100.000 usuarios. | El día de desarrollo corresponde a la primera versión, no al primer dólar. La instalación no prueba uso o pago. [Política de extensiones](chromium-extensions.md). |
| [DB Pro](https://news.ycombinator.com/item?id=46309025) | Comenzó en octubre de 2025, lanzó a fines de noviembre y declaró superar USD 1.000 de MRR al 18 de diciembre. Compartía diarios de desarrollo. | No se conoce la fecha exacta del primer pago ni cuántas ventas se explican por los videos. |
| [DedupX](https://news.ycombinator.com/item?id=46310334) | Aplicación de macOS para fotos duplicadas. Prueba sin tarjeta, aproximadamente USD 5,99 anuales o USD 16,99 por licencia permanente. Declara más de 100 clientes de pago. | Sin mezcla por plan ni período de conteo. Evitar sumar la licencia permanente al MRR. |
| [JustFax Online](https://news.ycombinator.com/item?id=46310161) | Declara facturación bruta superior a EUR 500 al mes durante varios meses con pagos individuales. | Una sucesión de compradores ocasionales puede sostener ventas mensuales sin suscripciones. Cifra en euros y sin prueba de margen. |

**[Autorreportado] 07/01/2026.** [Seis meses de un SaaS, prompthance](https://news.ycombinator.com/item?id=46523039). El autor describe nueve suscripciones y unos USD 100 de MRR iniciales, caída de 100 a cuatro visitas diarias y un repunte tras una mención en una cuenta de Instagram que lo encontró en Product Hunt. Luego lanzó una oferta vitalicia de USD 40 y comunicó USD 962 de MRR. Sin conciliación de pagos únicos y recurrentes, el último monto tiene evidencia insuficiente para usarlo como ingreso recurrente verificado.

**[Hipótesis] Decisión al 14/12/2026.** En el [registro del experimento](../experimentos/primer-cobro.md), separar día de primera versión, día en que se puso precio, primera venta, primer retiro, licencias y renovación. Preguntar cómo descubrió el producto el comprador permite identificar menciones indirectas que no aparecen en la analítica de último clic.
