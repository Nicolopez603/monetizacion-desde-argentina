# Del video a la compra de un SaaS o descargable en EE. UU.

**Consulta del 15/12/2026.** [Hipótesis] Para decidir si repetir una campaña desde Argentina, elegí una sola regla comercial y conciliá los pedidos. Pregunta de ejemplo: ¿cuánto dejaron en 30 días los clientes nuevos de EE. UU. que llegaron desde una demo? Los plazos del ejemplo son una decisión de medición. No fijan el momento de facturación ni el inicio del plazo cambiario. [Cobros y documentación](../decisiones/comex-plataformas.md).

## Cuatro registros suficientes para empezar

| Registro | Ejemplo ficticio | Qué prueba |
|---|---|---|
| Pieza | `demo_b03`, enlace desde un tutorial, sin pauta | [Hipótesis] Mide esa pieza solo si el enlace es exclusivo. Un enlace de biografía compartido mide el perfil o la campaña. |
| Sesión | Campaña `oficios_us`, geografía estimada US, primera cotización exportada | [Hecho-oficial] [Google Analytics aproxima el lugar según el tráfico](https://support.google.com/analytics/answer/9268042?hl=es). [Hipótesis] El nombre de la campaña expresa la intención del anunciante. Ninguno acredita país de facturación. |
| Pedido | Referencia interna opaca, compra aprobada, importe sin impuesto de venta, país de facturación US si consta, primera compra o renovación | [Hipótesis] La venta se cuenta una vez contra el sistema de cobros. Si solo conocés el país del revendedor, dejá el del comprador pendiente. |
| Liquidación | Lote, pedidos, ajustes, retenciones, gastos, saldo, giro y acreditación | [Hipótesis] El lote se reconcilia por importes y referencias. Puede reunir ventas de muchos países y campañas. [Primera acreditación](../experimentos/primer-cobro.md). |

### Desde el enlace

**[Hecho-oficial]** Las [etiquetas de campaña](https://support.google.com/analytics/answer/10917952?hl=es) distinguen mayúsculas. [GA4 asocia cada sesión a una fuente o campaña](https://support.google.com/analytics/answer/11242841?hl=es). Cambiar los parámetros a mitad de una sesión no inicia automáticamente otra. Las [políticas de Google](https://support.google.com/analytics/answer/6366371?hl=en) excluyen datos que permitan identificar a una persona, también en rutas y parámetros.

**[Hipótesis]** Usá etiquetas públicas legibles. Este ejemplo ficticio no transmite datos ni hace falta visitarlo.

```text
https://example.com/estimate?utm_source=youtube&utm_medium=organic_social&utm_campaign=oficios_us&utm_content=demo_b03
```

1. **[Hipótesis]** Abrí el recorrido de prueba desde el navegador integrado de la red y después desde escritorio. Comprobá redirección, idioma, precio, formulario, activación y paso al pago. Si una pantalla pierde la referencia, guardá «sin atribuir» antes de corregirla. Registrá en qué paso se perdió.
2. **[Hipótesis]** En el sitio aceptá una lista acotada de campañas. Vinculá una referencia interna a la compra al crear el pago. Un parámetro modificable por el visitante no valida el importe, el plan ni el derecho a cobrar una comisión. No copies la URL completa ni el contenido de formularios a la plataforma de analítica.
3. **[Hipótesis]** Fijá con anticipación una regla, por ejemplo el último enlace elegible dentro de siete días para la primera compra. Si el ciclo B2B tarda meses, elegí un plazo acorde y conservá la primera consulta por separado. Mostrá también el origen declarado y las ventas sin origen. La suma de ventas únicas entre campañas más las no atribuidas debe cerrar contra pedidos netos del mismo universo.
4. **[Hipótesis]** Antes de pagar anuncios, probá los estados de la tabla siguiente con datos ficticios o el entorno de prueba permitido. No hagas autocompras para simular demanda. Si el producto es móvil, revisá [la atribución de tienda](atribucion-apps.md) y [las condiciones del enlace de pago](../decisiones/checkout-movil-eeuu.md).

## Qué registrar en cada proveedor

| Plataforma | Qué documenta | Qué comprobar en la integración |
|---|---|---|
| Paddle Billing | [Hecho-oficial] [custom_data](https://developer.paddle.com/api-reference/about/custom-data/) de Paddle.js llega a la transacción y, con ítems recurrentes, a la suscripción. [transaction.completed](https://developer.paddle.com/webhooks/transactions/transaction-completed/) sigue al estado pagado. | [Hipótesis] Conservá una referencia de campaña en el pedido. El evento de pago y el de finalización pueden pertenecer a una sola venta. Una renovación puede heredar la campaña inicial y seguir siendo una renovación. |
| Polar | [Hecho-oficial] Los [metadatos del checkout](https://polar.sh/docs/api-reference/checkouts/create-session) pasan al pedido o suscripción. [order.created](https://polar.sh/docs/api-reference/webhooks/order.created) puede llegar pendiente. [order.paid](https://polar.sh/docs/api-reference/2026-10/order_paid) acredita pago procesado y muestra campos de facturación y reembolsos. [order.updated](https://polar.sh/docs/api-reference/webhooks/order.updated) abarca devoluciones totales o parciales. | [Hipótesis] Revisá la versión del esquema y separá compra, alta, cambio y renovación. Una orden gratuita o de prueba no cuenta como dólar cobrado. Si el reembolso del pedido se informa acumulado, actualizá el saldo en lugar de volver a restar el total en cada aviso. |
| Gumroad | [Hecho-oficial] En [UTM Link Tracking](https://gumroad.com/help/article/74-the-analytics-dashboard) el enlace creado en el panel atribuye compras durante siete días. Para una página de producto cuenta ese producto. Para perfil, suscripción o publicación pueden contar otros productos. | [Hipótesis] Si medís una plantilla, usá su página. Si comparás contra GA4 o un registro propio, anotá ventana y alcance de cada uno. No atribuyas todas las compras del perfil a la plantilla. |

**[Hecho-oficial]** En Paddle un [mismo evento puede repetirse y llegar fuera de orden](https://developer.paddle.com/webhooks/about/how-webhooks-work/). La clave de duplicados es `event_id`. `occurred_at` permite ordenar los hechos. La mayoría de los reembolsos reales pasa por [un estado pendiente de aprobación](https://developer.paddle.com/webhooks/adjustments/adjustment-created/). **[Hipótesis]** Separá el evento de la operación. Dos eventos distintos pueden describir el mismo pedido. Conservá los ajustes pendientes aparte y, si hay contradicción, conciliá contra el estado del proveedor.

**[Hecho-oficial]** Para [evitar compras duplicadas en Analytics](https://support.google.com/analytics/answer/12313109?hl=es), asigná un `transaction_id` único por pedido. Una cadena vacía puede combinar compras distintas. **[Hipótesis]** Verificá los totales contra el proveedor aunque el panel deduplique bien. [Renovaciones, reintentos y bajas](../decisiones/renovaciones-y-reembolsos.md).

### Pruebas de aceptación sin dinero

**[Cálculo propio]** Ejemplo en USD antes de comisiones. Todos los cobros son del mismo comprador estadounidense, salvo la última fila. Cada fila incluye lo acumulado hasta ese momento. Se excluyen ventas sin país de esta columna de EE. UU.

| Hecho simulado | Pedidos de EE. UU. con saldo positivo | Compradores nuevos netos de EE. UU. | Ventas netas de devoluciones de EE. UU. |
|---|---:|---:|---:|
| Se abre la página de gracias antes de confirmar el pago | 0 | 0 | 0 |
| Se confirma una compra por 30 y se repite el aviso | 1 | 1 | 30 |
| Se pide la devolución de 10, todavía pendiente | 1 | 1 | 30 |
| Se aprueban esos 10, luego llega un aviso de pago anterior | 1 | 1 | 20 |
| Se procesa una renovación por 30 | 2 | 1 | 50 |
| Se devuelve la renovación completa | 1 | 1 | 20 |
| Llega otro pedido por 15 sin país ni campaña | 1 | 1 | 20 |

**[Cálculo propio]** En el último corte quedan USD 35 globales, USD 20 atribuidos a EE. UU. y USD 15 sin país. Quien compre dos veces cuenta una vez como comprador. Si se devolvieran también los USD 20, ese cliente quedaría fuera del recuento neto, con su costo de captación todavía registrado.

## Antes de activar un píxel, subir contactos o grabar sesiones

**[Hecho-oficial]** La [Ley argentina 25.326, arts. 4 a 6, 9 a 12 y 25](https://www.argentina.gob.ar/normativa/nacional/ley-25326-64790/actualizacion) aborda calidad, consentimiento y sus excepciones, información, seguridad, confidencialidad, cesión, transferencias y tratamiento por cuenta de terceros. EE. UU. no figura en la [lista argentina de destinos adecuados](https://www.argentina.gob.ar/transferencias-internacionales) consultada. Para transferencias alcanzadas, la AAIP detalla excepciones, consentimiento expreso y mecanismos de protección.

**[Hecho-oficial] 25/11/2026.** La [Resolución AAIP 188/2026, arts. 1 y 2](https://www.boletinoficial.gob.ar/detalleAviso/primera/350736/20261125?anexos=1) aprobó modelos del Convenio 108 para relaciones entre responsables, entre responsable y encargado y entre encargados, con vigencia desde la publicación. [Texto oficial](https://www.argentina.gob.ar/normativa/nacional/norma-432523/texto). La mera existencia de un modelo no demuestra que el contrato del proveedor lo incorpore.

**[Hipótesis]** Para una primera medición, preferí totales por campaña. Antes de transmitir datos individuales, documentá qué datos salen, desde dónde y hacia quién, en qué país los procesan o consultan, para qué finalidad y cuándo se borran. Revisá formularios, soporte, CRM, analítica y subcontratistas. Excluí campos de pago y datos sensibles. Un nombre comercial estadounidense no determina por sí solo el recorrido de los datos.

**[Hipótesis] Preguntas para asesoramiento jurídico.** ¿Qué entidad define el uso y cuál actúa por encargo? ¿Hay una transferencia desde Argentina alcanzada por la ley? ¿Qué base y mecanismo la cubren? ¿El acuerdo particular requiere aprobación o trámite? ¿Qué hay que informar, bloquear o eliminar si se retira el consentimiento? Revisá también [promoción y privacidad en el mercado estadounidense](../lanzamiento/privacidad-y-publicidad.md). Para bases fiscales y fecha del cobro, confirmalo con un contador y Comercio Exterior del banco.

[Comparar el margen de las campañas](../experimentos/margen-por-campania.md) · [Volver a la guía](README.md).
