# Cobrar dentro de la app o enlazar a la web en EE. UU.

**Corte y consulta de las fuentes al 15/12/2026.** Desarrollador que opera desde Argentina y vende una suscripción digital a consumidores de EE. UU. en una app para teléfono o tablet. Se analiza el enlace que sale **de la app**. Un anuncio en redes que lleva al sitio antes de instalarla tiene otro recorrido. [Costos de publicar y retirar](tiendas-moviles.md).

**[Hipótesis]** Para una primera suscripción de bajo precio, usaría la facturación integrada como referencia. Antes de agregar otro cobro, confirmaría qué admite la tienda para ese usuario, cuánto retiene cada participante y quién resuelve impuestos, cancelaciones y reclamos.

## Qué cambia según la tienda

| Ruta | [Hecho-oficial] Alcance y requisitos consultados al corte |
|---|---|
| Apple, compra integrada | El [Small Business Program](https://developer.apple.com/app-store/small-business-program/) aplica una comisión reducida del 15% a participantes elegibles. Revisar ingresos y cuentas asociadas. |
| Apple, enlace a otra forma de pago | [Cambio del 01/05/2025](https://developer.apple.com/news/?id=9txfddzf) y [guía vigente, 3.1.1(a) y 3.1.3](https://developer.apple.com/app-store/review/guidelines/). En la tienda estadounidense de la App Store no se necesita el permiso especial de enlace externo para incluir botones, enlaces o llamados a comprar por otro medio. La excepción depende de la tienda del usuario. |
| Google Play Billing | [Tarifas de EE. UU. desde el 30/06/2026](https://support.google.com/googleplay/android-developer/answer/112622?hl=en). Suscripción autorrenovable, 10% de servicio y 5% de facturación. Para otras compras importan la fecha de instalación o primera actualización y los programas aplicables. |
| Google Play, facturación alternativa dentro de la app | [Alternative billing](https://support.google.com/googleplay/android-developer/answer/16497028?hl=en). Exige inscripción, integración por API y configuración por app. Permite ofrecerla junto a Play Billing o en su lugar. La suscripción autorrenovable figura al 10% de servicio. Prever soporte, historial, gestión de suscripción, devoluciones y disputas. |
| Google Play, enlace desde la app hacia una oferta externa | [External content links](https://support.google.com/googleplay/android-developer/answer/16470497?hl=en). Desarrolladores de otras regiones pueden solicitar el alta para usuarios de EE. UU. y sus territorios. Requiere aprobación, API y destino conforme. Para la suscripción recurrente alcanzada figura 10% de servicio. Participar en facturación alternativa no da de alta automáticamente en este programa. |

**[Hipótesis]** El permiso de Apple para mostrar un enlace no basta para presupuestar comisión cero ni para incorporar un procesador dentro de cualquier app. Revisá el contrato aceptado, la categoría y la tienda efectiva. En Google, que se admita una solicitud desde otra región tampoco certifica el alta de una cuenta argentina ni el retiro al banco.

## Google Play tiene dos plazos de 24 horas

**[Hecho-oficial]** La [cronología de Google para EE. UU.](https://support.google.com/googleplay/android-developer/answer/15582165?hl=en) registra el aviso del 22/07/2026. Desde el **01/10/2026** rigen reporte de transacciones y tarifas correspondientes en ambos programas externos. La actualización del **21/10/2026** extendió hasta el **01/02/2027** el plazo para informar y pagar por *descargas exitosas* del programa de enlaces externos. Ese aplazamiento se refiere a descargas de apps externas. La [ficha específica](https://support.google.com/googleplay/android-developer/answer/16470497?hl=en) mantiene octubre para transacciones.

**[Hecho-oficial]** Para un enlace cuyo fin es descargar una app externa, la [FAQ de Google Play](https://support.google.com/googleplay/android-developer/answer/16470497?hl=en) distingue el cargo fijo publicado, sujeto a ajustes, de USD 2,85 por app o USD 3,65 por juego. Bajo ese cuadro, las compras derivadas de la misma salida de descarga no suman una segunda tarifa transaccional, incluso en la ventana de 24 horas. Una nueva salida a comprar se analiza por separado. Revisá la fecha de aplicación para descargas indicada arriba.

1. **[Hecho-oficial] Ventana del enlace.** Para [enlaces externos](https://support.google.com/googleplay/android-developer/answer/16470497?hl=en) Google describe los cargos sobre transacciones o instalaciones completadas dentro de las 24 horas de seguir el enlace. Su apartado de reportes incluye pruebas de USD 0, nuevas compras, renovaciones y cambios de plan.
2. **[Hecho-oficial] Plazo para informar la compra.** La [guía de integración del servidor](https://developer.android.com/google/play/billing/outside-gpb-backend) indica reportarla dentro de las 24 horas **desde que se completa**. Una renovación usa un identificador nuevo y se vincula a la transacción inicial. También hay que contemplar devoluciones. Los identificadores no deben contener datos personales ni confidenciales.

**[Cálculo propio]** Si el enlace se abre el lunes a las 10 y la compra se completa el martes a las 8 en la misma zona sin cambio de hora, pasaron 22 horas. El plazo técnico para informar esa compra llega al miércoles a las 8. **[Hipótesis]** Informala al confirmarse. No programes el descarte de renovaciones por haber transcurrido más de un día desde el primer clic. Confirmá el criterio de cobro de cada evento en los términos de la cuenta.

## Ejemplo con una primera compra de USD 10

**[Cálculo propio]** Una suscripción autorrenovable, compra inicial alcanzada dentro de la ventana. Misma base de USD 10 para cada cargo, sin impuestos, conversión, retiro, devoluciones ni costos de soporte. El procesador externo de este ejemplo es hipotético. Las tasas de tienda salen de [Play Billing](https://support.google.com/googleplay/android-developer/answer/112622?hl=en) y [enlaces externos](https://support.google.com/googleplay/android-developer/answer/16470497?hl=en).

| Ruta | Cargo de Google | Procesador externo | Queda antes de otros costos |
|---|---:|---:|---:|
| Play Billing | USD 1,50 | — | USD 8,50 |
| Enlace con procesador al 5% + USD 0,50 | USD 1,00 | USD 1,00 | USD 8,00 |

**[Cálculo propio]** A ese precio, el costo externo total debe ser inferior a USD 0,50 por compra para mejorar el saldo de Play Billing a igual conversión. **[Hipótesis]** Medí cuánto queda por cada 100 personas a las que mostraste la oferta. Un proceso de pago más largo puede cambiar la proporción que compra.

## Prueba previa a la publicación

- **[Hecho-oficial]** La [guía técnica de enlaces de Google, 08/09/2026](https://developer.android.com/google/play/billing/externalcontentlinks/integration) exige un token nuevo por salida y recomienda cuentas de prueba de licencia. Google no factura las operaciones iniciadas por esas cuentas. **[Hipótesis]** Usá también el entorno de prueba del procesador externo. Probá acceso permitido y denegado, abandono, prueba gratuita, cobro, renovación, devolución y cancelación. Compará permisos de uso, reportes y saldos.
- **[Hecho-oficial]** Para las jurisdicciones estadounidenses que enumera, [Google, sección United States](https://support.google.com/googleplay/android-developer/answer/138000?hl=en) gestiona el impuesto sobre ventas en las operaciones indicadas con su facturación. Si se utiliza facturación alternativa asigna al desarrollador la responsabilidad por el impuesto que corresponda.
- **[Hipótesis]** Antes de habilitar el enlace, identificá al vendedor contractual y al pagador, revisá el [impuesto en destino](impuestos-en-destino.md), las [bajas y avisos](../lanzamiento/venta-responsable.md) y la [conciliación bancaria argentina](comex-plataformas.md). Confirmalo con un contador y con Comercio Exterior. Volvé a verificar la política territorial y las fechas antes de cada cambio de cobro. No se hizo un alta ni se cursaron pagos para esta revisión.
