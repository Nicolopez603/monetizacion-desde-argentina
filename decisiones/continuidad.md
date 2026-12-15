# Si cierra el proveedor · cómo conservar clientes, licencias y caja

**Corte y consulta de todos los bloques y enlaces al 15/12/2026.** Para quien opera y factura desde Argentina a compradores de EE. UU. El caso urgente es Lemon Squeezy. Las pruebas sugeridas sirven también para otro cierre o suspensión. Investigación documental, sin acceso a cuentas, migraciones de prueba ni giros bancarios reales.

[Hipótesis] **Objetivo del cambio.** Cada período pago debe conservar su acceso. Cada renovación debe tener un solo responsable. Cada importe pendiente debe poder conciliarse con una venta, una devolución o una retención. Si hoy no podés identificar esos tres datos, empezá por la copia de registros y el mapa de fechas. [Fiscalidad del MoR](facturacion-mor.md) · [banco y comprobantes](comex-plataformas.md) · [devoluciones](renovaciones-y-reembolsos.md).

## 1. Qué vence y cuándo

| Fecha o etapa | Hecho comprobado y límite |
|---|---|
| 16/11/2026 | [Hecho-oficial] [Lemon Squeezy anunció el cierre](https://www.lemonsqueezy.com/blog/saying-goodbye-to-lemon-squeezy). Cerró las nuevas altas. |
| 15/12/2026 | [Hecho-oficial] Según las [preguntas de cierre](https://docs.lemonsqueezy.com/migration/faq), las tiendas existentes pueden seguir operando durante la transición. Conviene iniciar la planificación ya. |
| Mediados de enero de 2027 | [Hecho-oficial] Último inicio recomendado por [Lemon Squeezy](https://docs.lemonsqueezy.com/migration). La [guía de migración](https://docs.lemonsqueezy.com/migration/guide/faqs) estima de cuatro a ocho semanas para el proceso completo. Otro destino puede tener tiempos distintos. |
| 31/03/2027 | [Hecho-oficial] [Fin de operaciones](https://docs.lemonsqueezy.com/migration) y del acceso anunciado al panel. Dejan de procesarse pagos y renovaciones. Los [archivos y licencias alojados](https://docs.lemonsqueezy.com/migration/digital-fulfillment) requieren una solución de reemplazo. Evitá depender de una hora de corte que las fuentes no especifican. |

[Cálculo propio] Entre el 15/12/2026 y el 31/03/2027 hay 106 días corridos sin contar el día inicial. Ocho semanas son 56 días. Si recién empezás el 15/01, quedan 75 días, apenas 19 por encima de esa estimación. No incluyen una garantía de verificación, de importación ni de primer retiro.

## 2. El filtro argentino antes de tocar código

[Hecho-oficial] 15/12/2026. **Stripe Managed Payments, la ruta sugerida por Lemon, no incluye Argentina entre las sedes empresariales admitidas** en la [tabla de elegibilidad de Stripe](https://docs.stripe.com/payments/managed-payments/eligibility). Exige revisión e integración directa. Excluye cuentas Express y cuentas controladas por plataformas. Que un comprador esté en EE. UU. o que la tienda ya reciba pagos por Express no acredita elegibilidad del vendedor. Volvé a consultar antes de migrar.

| Opción | Qué surge de la documentación del proveedor al 15/12/2026 | Qué pedir por escrito antes de elegir [Hipótesis] |
|---|---|---|
| Paddle | [Hecho-oficial] Argentina no figura entre los [países excluidos](https://www.paddle.com/help/start/intro-to-paddle/which-countries-are-supported-by-paddle). Hay [guía específica desde Lemon Squeezy](https://developer.paddle.com/migrate/other-platforms/lemon-squeezy/) con importación asistida sujeta a evaluación. | Aceptación del producto y su uso de IA, elegibilidad de la tienda para importar tarjetas, calendario, comisiones y retiro a la cuenta bancaria argentina elegida. |
| Polar | [Hecho-oficial] [Argentina figura en destinos](https://polar.sh/docs/merchant-of-record/supported-countries). [Pide cuenta bancaria local y moneda local](https://polar.sh/docs/features/finance/accounts) vía Connect Express. | Si opera una persona humana argentina, confirmar activación, pago en ARS, comprobante de ingreso, datos migrables y posibilidad real de preservar las renovaciones. |
| Creem | [Hecho-oficial] La [lista de países](https://docs.creem.io/merchant-of-record/supported-countries) incluye Argentina. | Pedir vía, moneda, comisiones, mínimo, aceptación de la actividad, condiciones de salida y demostración de importación para esa tienda. |
| Contrato B2B directo | [Hipótesis] Para pocos clientes identificados, evaluar nuevo contrato, factura y giro bancario según el [circuito local](cobrar-desde-argentina.md). | Confirmar por separado responsabilidades de impuestos en destino, aceptación expresa del cliente, costos de transferencia y soporte de [Comercio Exterior](comex-plataformas.md). |

[Hipótesis] Para una cartera de tarjetas empezaría pidiendo evaluación a Paddle. Para una tienda de descargas sin recurrencia pesaría más cuánto cuesta recibir el dinero y restablecer las entregas. Si falta aprobación, frená nuevas preventas largas y comunicá alternativas. No uses domicilio ficticio ni cuentas prestadas. No encontré evidencia confiable de aprobación garantizada de una tienda argentina ni de portabilidad universal de suscripciones. Las comparaciones comerciales de los proveedores tienen interés en captar clientes. [Revisión de admisión y riesgos](aprobacion-y-retiros.md).

## 3. Copia que sirve para reconstruir el negocio

[Hipótesis] Prepará dos cortes privados. El primero permite construir y ensayar el destino. El segundo, inmediatamente antes del cambio, incluye altas, bajas, devoluciones y modificaciones posteriores. Identificá cada corte con fecha y hora UTC, tienda, ambiente, cantidad de registros y suma por moneda. Guardá una copia cifrada separada de la cuenta del proveedor. Verificá que una persona autorizada pueda restaurarla. Nunca subas archivos de clientes al repo ni pegues credenciales en asistentes.

| Qué rescatar | Función documentada [Hecho-oficial] 15/12/2026 | Prueba de control [Hipótesis] |
|---|---|---|
| Catálogo y beneficios | [Guía de equivalencias de Paddle](https://developer.paddle.com/migrate/other-platforms/lemon-squeezy/) para productos, variantes, precios históricos, cupones y descuentos. | Identificá moneda, período, asientos, precio efectivo, impuestos incluidos o aparte, renovaciones con descuento restantes y acceso prometido. Separá prueba y producción. |
| Órdenes | [Orders → Export](https://docs.lemonsqueezy.com/help/orders/exporting-orders). El CSV puede incluir datos personales. [Paddle explica el uso de códigos postales](https://developer.paddle.com/migrate/other-platforms/lemon-squeezy/) al importar. | Conciliá por ID de pedido, estado, reembolso, moneda y fecha. Usá el canal seguro indicado por el proveedor para transferir solo los campos necesarios. |
| Renovaciones | [API de suscripciones paginada](https://docs.lemonsqueezy.com/api/subscriptions/list-all-subscriptions) y [campos y estados](https://docs.lemonsqueezy.com/api/subscriptions/the-subscription-object). | Verificá todas las páginas y los totales por estado. En mora, `renews_at` puede ser un reintento. Para canceladas, `ends_at` puede conservar acceso ya pago. |
| Descargas y licencias | [Claves](https://docs.lemonsqueezy.com/api/license-keys/list-all-license-keys), [activaciones](https://docs.lemonsqueezy.com/api/license-key-instances/list-all-license-key-instances) y [entregas digitales](https://docs.lemonsqueezy.com/migration/digital-fulfillment). | Restaurá archivos, versiones, límites de equipos y revocaciones. Abrí una descarga histórica desde otra sesión. Si la app valida contra Lemon, distribuí con tiempo una versión que consulte el nuevo servicio. |
| Historial financiero | [Documentación de cierre](https://docs.lemonsqueezy.com/migration/faq) y [alcance de importación de Paddle](https://developer.paddle.com/migrate/other-platforms/lemon-squeezy/). Historial de órdenes, facturas, devoluciones y desembolsos queda en origen. | Descargá facturas, reportes de saldo y movimientos, litigios y constancias fiscales de la cuenta de pago. Guardá correspondencia y referencia de cada depósito bancario. |
| Afiliados y enlaces | [Paddle detalla el fin de referidos y las exclusiones](https://developer.paddle.com/migrate/other-platforms/lemon-squeezy/). La audiencia de email y afiliados requieren gestión separada. | Separá comisiones devengadas de referidos futuros. Inventariá enlaces en web, redes, videos, anuncios, documentación, mails automáticos y dentro de la app. Conservá decisiones de baja y permisos de contacto. |

[Hipótesis] Mantené una fila privada por suscripción, incluso si un cliente tiene varias. Ejemplo sintético con fechas UTC. Nunca copies número completo de tarjeta, código de seguridad ni tokens de pago. Un CSV de clientes por sí solo no habilita cobros.

```csv
cuenta_interna,suscripcion_origen,estado_origen,pago_hasta,plan_destino,suscripcion_destino,responsable_proximo_cobro,control
cuenta_demo_A,origen_demo_1,activa,2027-02-10T12:00:00Z,mensual_demo,,origen,pendiente
cuenta_demo_A,origen_demo_2,cancelada,2027-03-05T12:00:00Z,anual_demo,,ninguno,respetar_acceso
```

## 4. Cómo pasar las renovaciones sin cobrar dos veces

[Hecho-oficial] 15/12/2026. El [proceso de Lemon Squeezy](https://docs.lemonsqueezy.com/migration/guide/faqs) distingue migrar a Managed Payments de cambiar a otro procesador. Los 14 días completos de aviso por lote y la opción de exclusión pertenecen al proceso de Managed Payments. PayPal requiere nueva compra. Cash App Pay solo admite el traslado indicado a Managed Payments. La guía excluye las suscripciones por uso de ese traslado. No extrapoles ese plazo ni esas condiciones a otros destinos.

### A. Importación asistida de tarjetas a Paddle

[Hecho-oficial] [Procedimiento de Paddle](https://developer.paddle.com/migrate/other-platforms/lemon-squeezy/), 15/12/2026. Solicitar evaluación del comercio y completar el formulario de Lemon en **My account → Settings → Migration**. Las tarjetas pasan entre procesadores. El vendedor arma el archivo de suscripciones según la plantilla del especialista. No recibe las credenciales de las tarjetas. Las canceladas quedan fuera. Para pausadas o en mora se acuerda con el especialista qué fecha informar.

[Hipótesis] Secuencia de aceptación basada en [esa guía](https://developer.paddle.com/migrate/other-platforms/lemon-squeezy/).

1. Creá productos y precios en producción. Verificá moneda, impuestos, descuentos remanentes y enlace al portal. Un identificador de prueba no sirve para la venta real.
2. Hacé la importación de muestra. Confirmá que `subscription.imported` vincula cada suscripción a su cuenta interna. Incluí dos planes del mismo cliente, una fila rechazada y una baja durante la prueba.
3. Cuando funcione el nuevo checkout, redirigí todas las altas nuevas antes del cambio masivo. Tomá el segundo corte y acordá por separado las renovaciones próximas al pase.
4. Conciliá el archivo de equivalencias de origen y destino contra pagos, fechas y accesos. Recién con la suscripción de destino verificada, cancelá su equivalente en origen. Verificá que quedó una sola próxima renovación. Cada fila rechazada vuelve a revisión individual.
5. Conservá ambos canales de eventos y portales mientras haya clientes en los dos sistemas. Una cancelación tardía del origen no debe borrar permisos vigentes del destino.

### B. El cliente acepta un nuevo checkout

[Hecho-oficial] 15/12/2026. La [ruta iniciada por el cliente de Paddle](https://developer.paddle.com/migrate/other-platforms/lemon-squeezy/) aplica también a PayPal, Cash App Pay o comercios sin importación asistida. Una suscripción nueva normalmente factura al abrirse. Para un período **activo y ya pagado** que todavía tiene tiempo por delante, la guía publica este mecanismo.

1. Ofrecer al titular un checkout de migración con precio recurrente inicial cero, plan definitivo, importe y fecha siguiente visibles. Asociar la cuenta correcta con un identificador interno opaco.
2. Ante `subscription.created`, reemplazar el ítem de precio cero por el precio real con `proration_billing_mode = do_not_bill`.
3. Fijar `next_billed_at` en la fecha futura válida de renovación de Lemon, de nuevo con `do_not_bill`. Paddle rechaza una fecha a menos de 30 minutos. Para pruebas gratis y pausas, la guía establece flujos distintos.
4. Verificar suscripción, importe y fecha en destino y cancelar la correspondiente en origen.

[Hipótesis] Reservá un margen operativo mayor a esos 30 minutos. Si el vencimiento ya pasó, hay un pago en vuelo o falla alguno de los pasos, suspendé el traslado de esa fila. Revisá ambos paneles y el último período abonado antes de ofrecer un cobro inmediato. Impedí que el enlace de precio cero se reutilice para obtener acceso fuera del proceso. Si la persona no acepta, respetá lo pago y no reprogrames cargos por tu cuenta. Revisá [condiciones de venta](../lanzamiento/venta-responsable.md) y [privacidad](../lanzamiento/privacidad-y-publicidad.md) con asesoría legal.

[Hipótesis] **Borrador para compradores en EE. UU. que deben volver a suscribirse.** Completá solo datos confirmados y usá tu dominio habitual. Evitá pedir datos de tarjeta por correo.

> Your current subscription is paid through [date and time zone]. To keep [plan] after that date, sign in to [official account page] and review the new subscription with [seller]. Your next charge would be [amount and currency, tax treatment] on [date], then every [period]. You can decline or cancel at [account page]. For billing questions, contact [support channel].

## 5. Ensayo de recuperación y criterio para detener el cambio

[Hecho-oficial] 15/12/2026. Los [webhooks de Paddle](https://developer.paddle.com/webhooks/about/how-webhooks-work/) pueden llegar repetidos y fuera de orden. El proveedor indica usar `event_id` para detectar eventos repetidos y `occurred_at` para ordenar. Validá la firma y procesá de manera que repetir un evento no duplique sus efectos.

[Hipótesis] **Ensayo privado con datos ficticios y sin cargos reales.** Antes de abrir ventas, fijá la pérdida de datos y tiempo de interrupción que el negocio tolera. Cronometrá desde el incidente hasta poder identificar el último pago, entrar al producto y gestionar la baja. Registrá la hora del último evento recuperado y comparala con el diario de cambios de origen.

| Fallo simulado | Qué verificar para aprobar | Si falla |
|---|---|---|
| Caída del checkout o rechazo de alta | Se puede pausar la compra sin cortar acceso ya pago. El usuario ve un aviso y un canal de soporte. | Detener campañas y enlaces rotos. Abrir lista de espera con permiso. |
| Eventos duplicados, atrasados o perdidos | Una sola alta y un solo recibo por operación. Una baja anterior no anula la renovación posterior válida. La consulta al proveedor permite reconstruir el estado. | Aislar operaciones ambiguas, reconciliar y reproducir eventos verificados. |
| Servicio de licencias desconectado | Una compra histórica válida instala, una licencia revocada sigue bloqueada y se conservan activaciones previas. | Mantener soporte manual limitado al período comprobado. |
| Restauración desde copia | En entorno aislado, sin correos ni débitos, coinciden conteos, sumas por moneda, descuentos, acceso y próximos cobros. | Corregir datos faltantes y repetir el ensayo completo. |
| Dos próximas facturas para el mismo servicio y período | El proceso detecta la colisión antes de ejecutar cobros. | Congelar el lote. Si hubo duplicación, documentar, resolver el reintegro con el proveedor y avisar al comprador. |
| API de IA fuera de servicio o sin saldo | Una tarea pendiente se puede reanudar sin consumir créditos dos veces. Se puede cerrar la toma de pedidos. | Pausar la función y devolver el crédito según las condiciones ofrecidas. Evaluar otro modelo solo si cumple calidad, costo y privacidad. [Costos IA](economia-ia.md). |

[Hipótesis] **Reversión.** Antes de aceptar pagos en el destino, podés revertir enlaces al origen si aún opera y está aprobado. Después del primer pago en destino, conservá su registro y su responsable. Frená altas nuevas si hace falta. Restaurar toda la base a un corte anterior sin aplicar los eventos posteriores puede borrar compras y reactivar bajas. Tras el cierre de Lemon, la contingencia es una entrega propia recuperable, soporte y un proveedor admitido.

## 6. Cuánta caja reservar

[Hecho-oficial] 15/12/2026. [Lemon Squeezy](https://docs.lemonsqueezy.com/migration/faq) indica que abonará las transacciones completadas si la cuenta está en buen estado. Para cerrar voluntariamente permite coordinar con soporte el pago final incluso por debajo del mínimo habitual de USD 50. Verificá cuenta bancaria y descargá constancias fiscales desde la cuenta de desembolso. La fuente no fija una fecha bancaria personal.

[Hecho-oficial] 15/12/2026. Al [migrar fuera de Polar](https://polar.sh/docs/migrate-away), se pausan retiros al menos 120 días desde la última orden paga o el inicio de la baja, lo que ocurra después. Esta condición corresponde a la salida de Polar. Para cada proveedor revisá [reservas y disputas](aprobacion-y-retiros.md).

[Cálculo propio] **Caja puente = máximo déficit acumulado entre hoy y cada vencimiento**, contando solo cobros disponibles para pagar, menos caja libre inicial, con piso cero. Ejemplo ficticio en USD. Un saldo retenido de 900 queda fuera hasta que efectivamente se libere.

| Fecha supuesta | Movimiento | Caja disponible antes de financiar |
|---|---|---:|
| Día 0 | Caja inicial 300 | 300 |
| Día 5 | Infraestructura y API −220 | 80 |
| Día 12 | Integración −250 y reintegros −100 | −270 |
| Día 25 | Primer desembolso disponible +400 | 130 |
| Día 35 | Infraestructura y API −220 | −90 |

[Cálculo propio] El faltante máximo es **USD 270**. Si los USD 400 recién entran el día 40, aumenta a **USD 490** antes de ese ingreso. Tomar solo el saldo del último día oculta el peor vencimiento. Repetí el cálculo por moneda de pago para evitar contar como USD utilizables un retiro en pesos.

[Hipótesis] **Decisión de salida.** Avanzá por lote solo cuando exista destino aprobado, acceso recuperable, conciliación completa y caja para tolerar demoras. La mejor evidencia es una renovación válida con un solo cargo y un desembolso acreditado y documentado. Una compra de prueba por sí sola deja abierta la disponibilidad de fondos. Si faltan documentos o la reserva compromete el servicio, reducí el lote o frená ventas.

[Hipótesis] Llevá a Comercio Exterior y al contador los contratos de ambos vendedores, fechas de disponibilidad, reservas, reportes de devolución, detalle bruto y neto, cuenta receptora y moneda. Preguntá qué hecho inicia el plazo cambiario en cada etapa, a quién corresponde facturar, qué documento respalda los ajustes y cómo tratar gastos o reintegros del proveedor saliente. Una retención contractual no demuestra por sí sola una prórroga. [Normativa cambiaria](cambios-bcra.md) · [Factura E y MoR](facturacion-mor.md). Confirmalo con un contador. [Lista para llevar](../argentina/impuestos-y-normativa.md#4-para-confirmar-con-el-contador-lista-para-llevar).
