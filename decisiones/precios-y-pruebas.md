# Qué cobrar en EE. UU. y cómo probarlo desde Argentina

**Corte y consulta de todas las fuentes, 15/12/2026. Importes en USD.** [Hipótesis] Empezá por la unidad que el comprador reconoce. Si resuelve una tarea una vez y la ejecuta en su equipo, probá pago único. Si necesita trabajar de forma recurrente, evaluá mensualidad. Si el uso dispara costos, definí cuánto incluye el precio y qué sucede al llegar al límite. Antes de ofrecer un año o acceso de por vida, calculá el costo de atenderlo.

[Hipótesis] Estas referencias comerciales sirven para diseñar ofertas. No acreditan ventas, tasas de conversión ni la admisión de una persona argentina. Para software web, verificá [aprobación del producto y cuenta](aprobacion-y-retiros.md), [costo hasta el retiro](proveedores-y-costos.md) y [documentación del cobro](facturacion-mor.md). Para una app móvil revisá [qué checkout se permite](checkout-movil-eeuu.md). Separamos precio al público, contribución económica y fondos acreditados.

## Qué compra el cliente

| Oferta observable | Condición publicada | Qué probar desde Argentina |
|---|---|---|
| Software de escritorio | [Hecho-oficial] [CleanShot Basic](https://cleanshot.com/pricing) cuesta 35 en un pago, incluye un año de actualizaciones y permite renovarlas por 19 al año. En la venta directa anuncia devolución por 30 días. | [Hipótesis] Para el [control de entregas fotográficas](../sintesis/oportunidades-eeuu.md), separá el uso local, las mejoras futuras y cualquier servicio en la nube. |
| Servicio opcional | [Hecho-oficial] [Obsidian](https://obsidian.md/pricing) presenta Sync por usuario a 5 mensuales o 4 por mes con cobro anual. Publish usa otra unidad, el sitio, a 10 mensuales u 8 por mes con cobro anual. | [Hipótesis] Si colaborar tiene valor recurrente, averiguá si los clientes prefieren pagar por estudio o por usuario. Explicá cómo cuentan los invitados. |
| SaaS para operaciones | [Hecho-oficial] [Time To Pet](https://www.timetopet.com/pricing) ofrece Lite a 25 por mes o 250 por año y Solo a 50 por mes o 500 por año. [Team](https://help.timetopet.com/en/articles/11547000-time-to-pet-billing-subscription-pricing) cuesta 40 de base más 16 por usuario activo hasta el número 25 y 5 por cada adicional. Team carece de plan anual. | [Hipótesis] Un complemento que solo cubre ausencias compite con parte del producto. Averiguá qué tareas siguen siendo manuales y qué personal pagaría el cliente durante meses tranquilos. |
| Funciones por nivel | [Hecho-oficial] [Joist](https://www.joist.com/pricing/) limita Basics a cinco documentos mensuales e incluye órdenes de cambio en Elite. Publica 14 días de prueba sin tarjeta. | [Hipótesis] En una herramienta de presupuestos, dejá que el contratista vea una comparación terminada. Definí qué cuenta como documento y si corregirlo agota otro cupo. |
| Licencia tras una suscripción | [Hecho-oficial] [JetBrains](https://sales.jetbrains.com/hc/en-gb/articles/207240845-What-is-a-perpetual-fallback-license-and-how-do-I-use-one) describe para productos elegibles una licencia tras 12 meses consecutivos. Cubre la versión principal disponible al empezar ese período y anteriores. Excluye [soporte y correcciones tras el vencimiento](https://support.jetbrains.com/hc/en-us/articles/40160024260498-Fallback-license-technical-support-and-defect-removal-do-not-apply-after-subscription-expires). | [Hipótesis] Separá versión, reinstalación, sistemas compatibles, actualizaciones y soporte antes de usar la palabra «perpetua». |

[Cálculo propio] Con [Time To Pet](https://www.timetopet.com/pricing), 12 meses de Lite cuestan 300. El ahorro anual de 50 equivale a 16,67 % y el promedio es 20,83 mensuales. La empresa calcula las devoluciones anuales con la tarifa mensual sin descuento. [Hipótesis] Mostrá el importe que se debita hoy, el período cubierto y cómo se calcula la devolución. El promedio mensual no representa el débito de cada mes.

## Prueba gratuita, muestra o garantía

| Mecanismo | Qué confirma la fuente | Decisión operativa |
|---|---|---|
| Sin tarjeta | [Hecho-oficial] En [Paddle Billing](https://developer.paddle.com/build/trials/cardless-trials/) la prueba sin tarjeta está en acceso anticipado público. Se configura el precio con `trial_period` y `requires_payment_method: false`. La transacción se crea por API. Paddle.js sirve para agregar el medio de pago después. Sin medio de pago al final, se cancela automáticamente. Existen limitaciones de panel, portal y correos. | [Hipótesis] Probá en entorno de ensayo el alta, el recordatorio, el vencimiento y la carga de tarjeta. Dejá claro qué acceso conservará la persona si no continúa. |
| Con medio de pago | [Hecho-oficial] [Polar](https://polar.sh/features/trials) recopila el medio al inicio, intenta cobrar al terminar la prueba y omite ese cargo si hubo cancelación durante la prueba. | [Hipótesis] Mostrá precio de renovación, frecuencia, día, hora y zona del cobro antes de confirmar. Ensayá cancelación previa y primer cargo rechazado. |
| Oferta de tienda | [Hecho-oficial] En [Apple](https://developer.apple.com/help/app-store-connect/manage-subscriptions/set-up-introductory-offers-for-auto-renewable-subscriptions) cada persona puede usar una sola oferta introductoria por grupo de suscripciones. Incluye prueba gratuita, pago anticipado o precio reducido durante períodos iniciales. | [Hipótesis] Comprobá elegibilidad antes de prometer otra prueba por pasar del plan mensual al anual. |
| Muestra o garantía | [Hecho-oficial] [CleanShot](https://cleanshot.com/pricing) diferencia la garantía de reembolso de la prueba previa. | [Hipótesis] Para una plantilla descargable, ofrecé una muestra con datos ficticios. En una garantía hay cobro inicial y posible devolución. Conciliá ambos movimientos. |

[Hipótesis] Ajustá la duración al tiempo que demora una persona en llegar al primer resultado. Una comparación de listas se puede demostrar al instante. Cubrir una ausencia requiere esperar un incidente o simularlo. Registrá por separado resultado con datos ficticios, trabajo real, pago y renovación. No asumas que usar una tarjeta o alargar la prueba causará una mejora. Ver [renovación y cancelación para consumidores](../lanzamiento/venta-responsable.md) e [impagos, reembolsos y contracargos](renovaciones-y-reembolsos.md).

## El precio mínimo depende del uso

[Hecho-oficial] [Paddle Checkout](https://www.paddle.com/pricing) publica 5 % más 0,50 por transacción y ofrece consultar una tarifa a medida para productos por debajo de 10. [Hipótesis] Las siguientes simulaciones suponen software web aprobado, un cargo por período, tarifa estándar aplicada sobre el precio mostrado, sin impuestos sobre la venta, devoluciones, disputas, conversión de moneda, retenciones ni gastos de retiro. Son ejemplos educativos. En una liquidación usá los importes efectivos y descontá cada cargo una sola vez.

[Cálculo propio] La contribución por período antes de adquisición y costos fijos es `P × (1 − comisión proporcional) − cargo fijo − costo de servir el período`. El precio para cubrir además una contribución objetivo es `(cargo fijo + costo de servir + objetivo) / (1 − comisión proporcional)`. Redondeá hacia arriba al centavo. Con 5 de costo y 10 de objetivo, `(0,50 + 5 + 10) / 0,95 = 16,3158…`, piso de 16,32. Con costo de 15, el piso sube a 26,85. El cliente puede decidir que ese precio no le conviene.

[Hecho-oficial] [Cloudflare Workers Standard](https://developers.cloudflare.com/workers/platform/pricing/) indica un mínimo de 5 por cuenta al mes, 10 millones de solicitudes y 30 millones de milisegundos de CPU incluidos. El excedente cuesta 0,30 por millón de solicitudes y 0,02 por millón de milisegundos de CPU. [Cálculo propio] Con 12 millones de solicitudes dinámicas facturables y 50 millones de milisegundos en la cuenta, solo esos conceptos sumarían `5 + 2 × 0,30 + 20 × 0,02 = 6`. El mínimo es por cuenta. Si ya se asignó entre clientes, evitá restarlo otra vez como costo fijo.

[Hipótesis] Para IA medí por trabajo terminado los intentos, inferencia, almacenamiento, reintentos y minutos de soporte. Observá la mediana y a los usuarios de mayor consumo. Si un plan permite gastar más de lo que factura, definí cupos y avisá antes de comprar excedentes. Publicá la unidad que consume crédito y la regla para intentos fallidos.

## Experimento con dos precios y una renovación

[Hipótesis] Para web, si los términos y las normas aplicables lo permiten, definí la población elegible antes de mostrar el precio. Asigná cada cuenta nueva a una oferta al azar y mantenela estable dentro de su equipo y entre visitas. Compará el mismo producto en USD, país, canal, período, prueba y condiciones. Evitá segmentos sensibles y respetá lo ofrecido. Si alternás precios por semanas, anotá estacionalidad y cambios de tráfico. Esa comparación es observacional.

**[Cálculo propio] Simulación del 15/12/2026.** Estos volúmenes son ficticios. Cada grupo tiene 1.000 visitantes elegibles distintos. Se asignan 300 de adquisición por grupo, 1 por prueba iniciada y 5 por mes pagado para servir la cuenta. Todos tuvieron tiempo de completar la prueba y llegar a la primera renovación. Se supone un pago por cuenta y ciclo, sin altas tardías ni recuperaciones pendientes. Se usa la [tarifa de Paddle](https://www.paddle.com/pricing) anterior.

| Paso | A mensual a 18 | B mensual a 24 |
|---|---:|---:|
| Pruebas iniciadas | 100 | 80 |
| Primeras cuentas que pagaron | 30 | 24 |
| Prueba → pago | 30 % | 30 % |
| Visitante → pago | 3 % | 2,4 % |
| Contribución por mes pagado | 11,60 | 17,30 |
| Primer ciclo tras pruebas y adquisición | 30 × 11,60 − 100 − 300 = −52 | 24 × 17,30 − 80 − 300 = 35,20 |
| Cuentas que pagaron la primera renovación | 21 de 30 | 8 de 24 |
| Contribución adicional de la renovación | 243,60 | 138,40 |
| Acumulado después de dos cobros posibles | 191,60 | 173,60 |
| Acumulado por visitante elegible | 0,1916 | 0,1736 |

[Cálculo propio] Con 80 pruebas y 300 de adquisición, B necesita al menos `techo(380 / 17,30) = 22` pagos iniciales para cubrir esos desembolsos. Con 10 renovaciones en lugar de 8, B acumularía `35,20 + 10 × 17,30 = 208,20`. Dos renovaciones cambian el orden de preferencia. [Hipótesis] Antes de decidir, estimá incertidumbre y repetí con cohortes maduras. La tabla no prueba que el precio haya causado las bajas.

[Hipótesis] Fijá antes de lanzar la métrica primaria, el efecto mínimo que justificaría el cambio, la ventana, el tope de gasto y la regla de cierre. Usá contribución acumulada por cuenta elegible con igual tiempo de seguimiento, incluidas las que nunca compraron. Si solo hay visitantes anónimos, documentá esa unidad y sus posibles duplicados. Revisá también reembolsos, reclamos, cancelación voluntaria e impagos. Con poco tráfico, ofrecé un piloto concreto con un único precio, registrá objeciones y tratá las ventas como evidencia inicial. Evitá declarar ganador por mirar el tablero muchas veces.

### Qué conservar de cada cohorte

[Hipótesis] Agrupá por fecha de primera exposición a la oferta, país confirmado o desconocido, canal, precio, moneda, producto y duración de la prueba. Compará renovaciones solo entre cuentas que tuvieron oportunidad de renovar. Para evaluar una prueba más larga, conservá además una ventana común desde la exposición inicial. Así podés ver cuánto demora el ingreso. Exportá agregados sin identificadores personales.

```csv
cohorte,edad_dias,mercado,origen,oferta,periodicidad,precio_usd,prueba_dias,elegibles,pruebas,activaciones,primeros_pagos,renovables,renovaciones_pagas,bajas,impagos,cobrado_sin_impuestos,devoluciones,comisiones,costo_servicio,costo_pruebas,adquisicion
```

## Descuento anual y licencia de por vida

[Cálculo propio] Con los supuestos de B, una anualidad ficticia de 240 aporta `240 × 0,95 − 0,50 − 12 × 5 = 167,50` si se presta todo el año. Doce pagos mensuales completos aportarían `12 × 17,30 = 207,60`. El punto de empate es `167,50 / 17,30 ≈ 9,68` mensualidades. La comparación excluye adquisición, costo de capital, devoluciones e inflación de costos. Dividir 240 por 12 da 20 de ingreso mensual normalizado. El cargo inicial sigue siendo 240.

[Cálculo propio] Con un único pago hipotético de 99, la misma comisión deja `99 × 0,95 − 0,50 = 93,55`. A 3 por mes de servicio cubre 31 meses completos y a 8 cubre 11. Al mes siguiente el saldo remanente sería insuficiente en ambos casos. [Hipótesis] Si hay gasto continuo, separá una licencia local de un servicio renovable o delimitá créditos y vigencia desde el inicio. Evitá financiar obligaciones ilimitadas con ventas futuras.

## Cambiar el precio en tiendas

- [Hecho-oficial] [Google Play](https://support.google.com/googleplay/android-developer/answer/16643292?hl=en) permite a desarrolladores comerciantes probar precios de productos de pago único. Admite hasta dos variantes y un control, un experimento por país a la vez y un máximo de seis meses. Los precios originales vuelven también 14 días después de alcanzar significación estadística. El informe evalúa diferencias de gasto. [Hipótesis] Revisá el margen antes de aplicar el cambio. Para ensayar capturas, usá el [experimento de ficha](../lanzamiento/aso-eeuu.md) por separado.
- [Hecho-oficial] En [suscripciones de Play](https://support.google.com/googleplay/android-developer/answer/12154973?hl=en), al cambiar el precio de un plan base autorrenovable se forma una cohorte con precio anterior. Se conserva hasta que la persona cambie de plan o se decida migrar esa cohorte conforme a las reglas aplicables.
- [Hecho-oficial] [Apple](https://developer.apple.com/help/app-store-connect/manage-subscriptions/manage-pricing-for-auto-renewable-subscriptions/) permite conservar el precio anterior ante un aumento. Si se traslada a clientes actuales, corresponden avisos o consentimiento según el caso. Una reducción del precio de renovación se aplica a las suscripciones existentes.

[Hipótesis] **Decisión desde Argentina.** Si un precio funciona en la prueba pero tarda demasiado en acumular el mínimo de retiro, verificá el calendario, los costos bancarios y [el momento de percepción con Comercio Exterior](cambios-bcra.md). Consultá con el contador cómo documentar anticipos, anulaciones y descuentos. Evaluá [la contribución por campaña](../experimentos/margen-por-campania.md) con la liquidación real antes de aumentar anuncios. Una venta anual puede mejorar la caja inicial y dejar menos recursos para atender el período vendido.
