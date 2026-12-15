# Consultar la guía con Grok Bot, Grok, Claude o ChatGPT

**Revisión del 15/12/2026.** La guía es de acceso abierto. Cada servicio puede tener sus propios límites. Los archivos funcionan como material de consulta. Una copia descargada no se actualiza automáticamente.

## Elegí el método según el asistente

- **Chat o proyecto.** En el [selector de consultas](https://nicolopez603.github.io/monetizacion-desde-argentina/) elegí asistente, tema y ejemplo. El TXT se genera localmente. Pegá la pregunta y adjuntá el archivo cuando el cliente no pueda leer el enlace. La página no inicia sesiones ni manda consultas.
- **GPT propio.** En el editor, separá las instrucciones de comportamiento de los documentos de conocimiento. Pegá [las instrucciones](instrucciones.txt) y cargá el TXT temático en Conocimiento. Probar primero en vista previa. [Crear un GPT, sección Knowledge](https://help.openai.com/en/articles/8554397-creating-a-gpt).
- **Claude Code, Codex y otros clientes locales.** El [servidor de consulta](mcp/uso.txt) ofrece `buscar_guia` y `leer_capitulo`. Requiere un cliente con transporte MCP local por stdio y una copia del repo. [Documentación de Claude Code](https://code.claude.com/docs/en/mcp) · [Codex](https://developers.openai.com/codex/mcp/) · [Transporte MCP](https://modelcontextprotocol.io/specification/latest/basic/transports). El cliente puede enviar fragmentos al proveedor del modelo. Si sólo acepta una dirección HTTPS, usá los TXT en ese cliente.
- **Comparar un escenario.** Las [calculadoras](https://nicolopez603.github.io/monetizacion-desde-argentina/calculadoras.html) preparan un resumen que se puede revisar antes de copiar. Usá cifras ficticias.

### Ejemplo para un agente con las herramientas conectadas

> Buscá con buscar_guia «¿Cómo facturo lo que cobro por Paddle?». Abrí la primera coincidencia de decisiones con leer_capitulo. Identificá versión, contraparte y tipo de operación. Explicá qué falta probar, enlazá las fuentes y distinguí lo leído en disco de una verificación en vivo.

## Primera consulta en cualquier chat

1. [Abrí el TXT breve](inicio.txt) y usá el botón de descarga del archivo en GitHub. Si el navegador muestra el texto, podés copiarlo.
2. Adjuntalo en un chat y pegá el ejemplo siguiente. Para uso habitual copiá además las [instrucciones completas](instrucciones.txt) en el proyecto o en el mensaje.
3. Si la pregunta exige más evidencia, elegí un tema de la tabla. Para un proyecto con más contexto, usá la [base consolidada](../llms-full.txt). Evitá cargar el consolidado y los mismos temas a la vez.

> Usá la guía adjunta. Indicá la fecha de corte y el archivo que pudiste leer. Una persona residente en Argentina vende cuatro suscripciones de USD 29 a compradores estadounidenses mediante Paddle Checkout. Si el giro SWIFT cuesta USD 15, ¿cuánto se vende, cuánto queda en la plataforma y cuánto se gira? Mostrá la fórmula, citá las fuentes y aclarame qué falta para resolver la Factura E y el plazo cambiario. Si no consultaste las fuentes en vivo, avisá.

**[Cálculo propio]** El [ejemplo](inicio.md) da USD 116 de venta bruta, USD 108,20 de saldo y USD 93,20 de giro bajo esos supuestos. Una respuesta que diga «facturá 93,20» sin analizar el contrato no supera esta prueba.

## Qué hacer en cada plataforma

| Servicio | Preparación | Reutilización y fuente oficial |
|---|---|---|
| Grok Bot | Adjuntá el TXT o compartí la URL pública que figura abajo y pedile que identifique el título y la fecha antes de responder. | Tras probarlo, pedile que guarde el procedimiento como una habilidad reutilizable. Verificá que pueda acceder a los documentos en la próxima consulta. [Archivos y enlaces](https://docs.grok.com/grok-bot/files-and-results) · [Habilidades](https://docs.grok.com/grok-bot/skills-routines-and-automations). |
| Grok web | Adjuntá el TXT en un chat o agregalo a un proyecto si está disponible en la cuenta. Pegá las instrucciones. | Si el documento aparece resumido, probá un archivo temático. [Preguntas frecuentes](https://docs.grok.com/grok/faq). |
| Claude | En Proyectos, creá uno y agregá el TXT a la base de conocimiento mediante el botón +. En «Establecer instrucciones del proyecto», pegá las instrucciones y guardá. | Abrí un chat dentro del proyecto. [Proyectos](https://support.claude.com/es/articles/9519177-como-puedo-crear-y-gestionar-proyectos) · [Archivos compatibles](https://support.claude.com/es/articles/8241126-cargar-archivos-en-claude). |
| ChatGPT | Creá un proyecto, agregá el TXT en Fuentes y pegá las instrucciones en el menú de tres puntos, Configuración del proyecto. | Iniciá el chat en ese proyecto. Al actualizar, quitá la copia vieja para evitar duplicados. [Proyectos en ChatGPT](https://help.openai.com/es-419/articles/10169521-projects-in-chatgpt). |
| Claude Code y otros agentes locales | Abrí una copia del repo como carpeta de trabajo. [CLAUDE.md](../CLAUDE.md) importa [AGENTS.md](../AGENTS.md). Para un cliente sin detección automática, indicá expresamente qué leer. | Pedí que use los Markdown originales. [Memoria de Claude Code](https://code.claude.com/docs/en/memory). |
| Otros asistentes con documentos | Probá un TXT por tema o pegá un párrafo con su URL. | El [mapa de enlaces](../llms.txt) sigue la propuesta [llms.txt](https://llmstxt.org/). La detección automática depende del cliente. |

### Mensaje para Grok Bot o para un asistente con navegación

```text
Leé https://raw.githubusercontent.com/Nicolopez603/monetizacion-desde-argentina/main/ia/inicio.txt
Si no accedés al texto, pedime que lo adjunte. Decime la fecha de la guía.
Quiero vender una herramienta de software desde Argentina a empresas de EE. UU.
Compará transferencia directa y revendedor. Indicá costos, plazos, factura,
evidencia faltante y qué verificar con el banco. Citá fuentes con fecha.
```

### Mensaje para guardar el método en Grok Bot

> Guardá como habilidad «Monetización desde Argentina» el procedimiento que acabamos de probar. Antes de usarlo, comprobá el acceso y la fecha de la guía. Pedime la edición actual si no está disponible. Guardá únicamente el método, sin mis cifras, datos ni conversaciones. No programes acciones.

## Un archivo por pregunta

| Pregunta | TXT recomendado |
|---|---|
| ¿Cómo probar demanda, calcular costos, preparar un cambio de proveedor y verificar IIBB? | [Operación desde Argentina](temas/operacion.txt) · [15 decisiones](../sintesis/hoja-de-ruta.md) |
| ¿Qué modelo, presupuesto, país y canal convienen? | [Estrategia y mercado](temas/modelos.txt) |
| ¿Quién acepta el producto y cuánto cuesta cobrar? | [Plataformas y bancos](temas/cobros.txt) |
| ¿Cómo ingresar y facturar el pago en Argentina? | [Facturación, impuestos y BCRA](temas/argentina.txt) |
| ¿Qué implica operar con una LLC? | [Estructuras legales](temas/estructuras.txt) |
| ¿Cómo vender apps, juegos, libros y contenido? | [Tiendas y creadores](temas/creadores.txt) |
| ¿Cómo medir el alcance en EE. UU. al publicar desde Argentina? | [Redes, pauta, medición, margen y evidencia de compradores](temas/redes.txt) |
| ¿Qué casos hay y qué se pudo comprobar? | [Casos y evidencia](temas/casos.txt) |
| ¿Dónde se discutieron cobros y problemas? | [Conversaciones A–M](temas/foros-a-m.txt) · [Conversaciones N–Z](temas/foros-n-z.txt) |

**Alcance.** Los temas y el consolidado incluyen capítulos de investigación con ruta, sección y fuentes. Se excluyen índices repetidos, notas internas, instrucciones técnicas y registros de enlaces redundantes. Los capítulos históricos conservan su estado de evidencia. La [guía actual](../README.md), las [correcciones](../fuentes/cambios-ronda4.md) y las fuentes oficiales vigentes tienen prioridad.

## Cómo detectar una respuesta poco confiable

- Si promete un retiro exitoso porque figura Argentina en una lista de países, pedile el comprobante que uniría plataforma, ordenante, moneda y banco.
- Si da una regla fiscal sin fecha, pedile el artículo aplicable y la fecha de vigencia. Si no puede navegar, que declare la limitación.
- Si presenta la mediana entre apps exitosas como un plazo garantizado, pedile la proporción que llegó al hito y el período de observación.
- Si pide una factura real, un CUIT, un correo, credenciales o un extracto para simular costos, usá datos ficticios. No compartas información privada.
