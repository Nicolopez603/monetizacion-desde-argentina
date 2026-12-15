# Cómo saber si encuentran tus videos en Google desde EE. UU.

**Corte y consulta de las fuentes del capítulo, 15/12/2026.** [Hipótesis] Si una persona publica desde Argentina y quiere vender una app en EE. UU., conviene abrir una segunda vía de descubrimiento. Mostrá cómo resolver una búsqueda real en una página y en un video. Medí por separado las apariciones en Google, en la red, en el sitio y en la caja. La documentación es general. No se verificó ninguna cuenta particular.

## Una medición que se pierde si se activa tarde

**[Hecho-oficial]** Google permite [agregar propiedades de plataforma](https://support.google.com/webmasters/answer/17148418) para **Instagram, TikTok, X y YouTube**. Verificá cada cuenta o canal por separado. [El historial disponible empieza con la verificación](https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms) y puede haber días de espera hasta ver resultados. La vista predeterminada de 28 días no reconstruye un mes de actividad anterior.

**[Hecho-oficial]** El [informe de plataformas](https://support.google.com/webmasters/answer/17148418) cubre superficies de Google. Incluso abrir un video en el reproductor de Google puede contar como clic. Para conocer las reproducciones que llegaron desde «Para ti» hay que ir al panel de la red. [Guía de comparación de propiedades sociales](https://developers.google.com/search/docs/monitor-debug/analyze-social-video-content).

| Pregunta | Fuente y lectura | Qué guardar en privado |
|---|---|---|
| ¿Qué buscan en EE. UU.? | [Hecho-oficial] [Google Trends](https://support.google.com/trends/answer/4365533) trabaja con una muestra normalizada por tiempo y lugar. La escala de 0 a 100 expresa interés relativo. | [Hipótesis] Compará dos frases en un mismo gráfico con EE. UU., fechas y tipo de búsqueda iguales. Un pico no implica más compras. |
| ¿Encuentran mi video en Google? | [Hecho-oficial] En [Search Console](https://support.google.com/webmasters/answer/17148418), elegí Agregar propiedad, la plataforma y el perfil. Verificá la titularidad. | [Hipótesis] En Rendimiento seleccioná el país Estados Unidos y una superficie. Tomá clics e impresiones por URL en días completos, desde que ambas propiedades tengan datos. |
| ¿Lo descubren dentro de la red? | [Hipótesis] Tomá el informe propio de la pieza y registrá si mide personas, vistas o seguidores. Ejemplos para [TikTok](tiktok/algoritmo-y-dispositivo.md) e [Instagram](instagram.md). | [Hipótesis] Conservá la unidad y el intervalo. No sumes las vistas a los clics de Google. Pueden incluir a la misma persona. |
| ¿Compran el producto? | [Hipótesis] Usá una [ruta atribuible](atribucion-web.md) y verificá la venta contra el procesador. | [Hipótesis] Separá país de la búsqueda, sesión, tienda y facturación. Un enlace de perfil compartido entre piezas mide el perfil. Sin un dato de unión, dejá la venta sin asignar. |

## Cómo cambia la lectura con IA

- **[Hecho-oficial] 01/12/2026.** [Google anunció](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights) clics y CTR además de impresiones en informes de IA generativa, también para propiedades de plataforma. La tarjeta de grupos de consultas tiene despliegue gradual. Una agrupación automática por marca tampoco acredita que los usuarios de dos cuentas sean distintos.
- **[Hecho-oficial]** El [informe de búsqueda generativa](https://support.google.com/webmasters/answer/16984139) incluye AI Overviews y AI Mode. Excluye la app Gemini. Permite separar el país de origen de la búsqueda y puede faltar si la exposición es insuficiente. No mide respuestas de ChatGPT, Grok ni Claude.
- **[Cálculo propio]** En una misma propiedad, con idénticas fechas, país, tipo, filtros y agrupación, 120 clics generales de los cuales 18 aparecen en IA dan 18 ÷ 120 = 15 % del total. El total sigue siendo 120. La [referencia de la API](https://developers.google.com/webmaster-tools/v1/searchanalytics/query) especifica que la vista general incluye las funciones generativas. Son clics, sin deduplicación de personas.

### Para quien ya consulta la API

**[Hecho-oficial] 09/12/2026.** [Google incorporó propiedades sociales y el parámetro de IA](https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms). El alta se hace en la interfaz. Usá la propiedad exacta devuelta por [sites.list](https://developers.google.com/webmaster-tools/v1/sites/list), que puede comenzar con `sc-creator-profile:`. La [referencia de searchanalytics.query](https://developers.google.com/webmaster-tools/v1/searchanalytics/query) admite acceso de lectura, fechas inclusivas en hora del Pacífico, filtro de país de tres letras y devolución de las filas principales. No garantiza una lista exhaustiva de URLs.

**[Hipótesis]** Ejemplo de cuerpo de consulta para una propiedad ya verificada antes del 1 de diciembre. Cambiá las fechas para cubrir días completos con datos. Se validó la estructura JSON localmente, sin consultar una propiedad real ni requerir credenciales.

```json
{
  "startDate": "2026-12-01",
  "endDate": "2026-12-07",
  "type": "web",
  "scope": "overall",
  "dimensions": ["page"],
  "dimensionFilterGroups": [
    {"filters": [{"dimension": "country", "operator": "equals", "expression": "USA"}]}
  ]
}
```

**[Hipótesis]** Repetí con `"scope": "generativeAi"`. Para el total del país, hacé otra consulta sin la dimensión de página. Compará cada total con su equivalente. No sumes las primeras filas para estimar todo el país. **[Hecho-oficial]** Con el alcance generativo [no hay posición media ni detalle por consulta individual](https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms). El gráfico de grupos de consultas de Insights es otra vista.

## Qué publicar si se opera desde Argentina

**[Hipótesis]** Supongamos una app de presupuestos. Compará *estimate template* con *driveway cleaning estimate* en EE. UU. Probá la frase que mejor represente la tarea paga, aun si tiene menor interés. En la página mostrá cómo cargar superficie en pies cuadrados, costos editables en USD y un PDF ficticio. En el video hacé la misma tarea. Ofrecé un ejemplo descargable. Evitá asumir que se sabe el precio de un servicio por estado.

- **[Hecho-oficial]** Google usa [el contenido visible para detectar el idioma](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites). Recomienda URLs separadas y enlaces visibles entre versiones. Los dominios de país suelen ser una señal geográfica fuerte. [Hipótesis] Empezá con una URL en inglés accesible desde cualquier lugar. No migres de dominio solo por la IP de quien publica.
- **[Hecho-oficial]** Cuando haya versiones regionales genuinas, [las referencias de idioma y región deben incluir la propia página y las variantes recíprocas](https://developers.google.com/search/docs/specialty/international/localized-versions). [Hipótesis] Una sola versión inglesa no necesita copias por estado.
- **[Hecho-oficial]** Google incluye en sus [políticas contra spam](https://developers.google.com/search/docs/essentials/spam-policies) las páginas puerta y el contenido masivo sin valor generado para manipular posiciones. [Hipótesis] Evitá clonar páginas por ciudad. Diferenciá la demo con una prueba original y datos reproducibles, en línea con la [guía de búsqueda con IA](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide).

**[Hipótesis]** Si hay impresiones de EE. UU. y pocos clics, contrastá la promesa del título con el resultado. Si aparecen clics en Google sin sesiones propias, comprobá si el destino era el video. Si hay visitas pero ninguna primera tarea terminada, revisá la página antes de invertir en tráfico. [Prueba de 30 días](experimento.md) · [Atribución en las tiendas](atribucion-apps.md).
