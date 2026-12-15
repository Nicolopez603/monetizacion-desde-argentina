# Apps desde Argentina · qué publicación trajo compradores de EE. UU.

**Corte y consulta de todas las fuentes, 15/12/2026.** Guía para una app con compras o suscripciones facturadas por App Store o Google Play. Se revisó documentación pública. Los números son ficticios. No se operaron cuentas ni se efectuaron compras.

**[Hipótesis]** Hay dos pruebas distintas. Para saber si alguien en EE. UU. puede ver el precio y suscribirse, usá los entornos oficiales de prueba. Para saber si un video consiguió clientes, observá la campaña en producción, el territorio que informa la tienda, los primeros pagos y las devoluciones. El [experimento de 30 días](experimento.md) puede terminar antes de que venzan las pruebas gratis.

## Probar la experiencia estadounidense desde Argentina

| Plataforma | Prueba sin cobrarle a un cliente | Qué mirar |
|---|---|---|
| iOS | [Hecho-oficial] En [App Store Connect](https://developer.apple.com/help/app-store-connect/test-in-app-purchases/manage-sandbox-apple-account-settings/) seleccioná Estados Unidos en el país de la cuenta **Sandbox**, guardá y volvé a iniciar sesión con esa cuenta de prueba en el dispositivo. [Sandbox](https://developer.apple.com/help/app-store-connect/test-in-app-purchases/overview-of-testing-in-sandbox) permite simular compras y acelerar renovaciones sin cargos. | [Hipótesis] Revisá precio, período y renovación. Probá una compra interrumpida y verificá que el servidor distinga el entorno de prueba. |
| Android | [Hecho-oficial] Registrá una cuenta como *license tester* en Play Console. Con esa cuenta, [Play Billing Lab](https://developer.android.com/google/play/billing/test/regions-and-promos) permite elegir el país de prueba desde cualquier ubicación. Seleccioná EE. UU. y usá las [tarjetas de prueba de aprobación y rechazo](https://developer.android.com/google/play/billing/test/subscriptions?hl=en). Dejá desactivados los pagos reales. | [Hipótesis] Revisá moneda, oferta disponible, primer pago rechazado y recuperación. Comprobá que ninguna operación de prueba llegue al tablero de ventas. |

**[Hipótesis]** Si falla la oferta en el entorno estadounidense, revisá la configuración del plan antes de invertir en pauta. Una prueba exitosa no comprueba alcance, aceptación de la cuenta comercial ni [retiro al banco argentino](../decisiones/tiendas-moviles.md).

## Un enlace por variante que puedas distinguir

**[Hipótesis]** Un equipo en Argentina publica dos demos en inglés sobre cómo presupuestar un trabajo. Identificá los enlaces como `igoficiosa` e `igoficiosb`. Si todos los videos comparten el mismo enlace de perfil, atribuile las visitas al perfil. Una fecha coincidente no identifica qué video vio cada comprador.

**[Hecho-oficial]** En [App Store Connect → Analytics → Acquisition → Campaigns](https://developer.apple.com/help/app-store-connect-analytics/acquisition/campaign-links/) generá el enlace cuando la app ya tenga datos de Analytics. El parámetro `pt` identifica la cuenta de desarrollador y se obtiene al generar el primer enlace. El parámetro `ct` identifica la campaña y admite hasta 30 caracteres. Conservá la URL generada. La ruta `/us/` admite redirección a la tienda local del visitante.

**[Hecho-oficial]** Google recomienda [Play Campaign URL Builder para anuncios de Android](https://support.google.com/analytics/answer/10917952?hl=en). La [guía de Google Play Juegos para PC](https://developer.android.com/games/playgames/user-acquisition?hl=es-419) ilustra el formato de parámetros codificados dentro de `referrer` y lo relaciona con Android móvil. Las reglas de conservación específicas de PC no se trasladan al teléfono.

**[Hipótesis]** Este ejemplo en Python 3 permite comprobar la codificación del enlace Android sin acceder a ninguna cuenta. Reemplazá el paquete ficticio por el real antes de distribuirlo. Probá también la cadena de redirecciones desde el navegador integrado en la red.

```python
from urllib.parse import urlencode, urlsplit, parse_qs

for variante in ("a", "b"):
    etiquetas = {
        "utm_source": "instagram",
        "utm_medium": "organic_social",
        "utm_campaign": "igoficios" + variante,
    }
    params = {"id": "com.example.oficios", "referrer": urlencode(etiquetas)}
    url = "https://play.google.com/store/apps/details?" + urlencode(params)
    recibido = parse_qs(urlsplit(url).query)["referrer"][0]
    assert parse_qs(recibido) == {k: [v] for k, v in etiquetas.items()}
    print(url)
```

**[Hipótesis]** La prueba local comprueba que los tres parámetros sobreviven a la codificación. Para comprobar la entrega, instalá desde Play en un entorno de prueba y contrastá la campaña recuperada con la esperada. Si falla ese paso, no asignes las ventas de esa instalación a la variante.

**[Hecho-oficial]** Si necesitás que las capturas de la ficha coincidan con la demo, [Apple](https://developer.apple.com/help/app-store-connect/create-custom-product-pages/configure-multiple-product-page-versions/) y [Google](https://support.google.com/googleplay/android-developer/answer/9867158?hl=en) permiten crear fichas personalizadas con enlaces propios. En Play, `listing` selecciona una ficha. [Hipótesis] Primero compará los videos con la misma ficha. Después conservá el video y probá otra ficha. Si cambiás ambos a la vez, solo podés evaluar el conjunto.

## Qué cuenta cada tienda

| Paso | iOS | Android |
|---|---|---|
| Clic y descarga | [Hecho-oficial] [Apple](https://developer.apple.com/help/app-store-connect-analytics/acquisition/campaign-links/) cuenta la primera descarga dentro de las 24 horas de usar el enlace. Entre varios enlaces de campaña en la ventana, el más reciente recibe el crédito por ventas posteriores. Una [nueva descarga manual](https://developer.apple.com/help/app-store-connect-analytics/acquisition/acquisition/) restablece la fuente para eventos siguientes. | [Hecho-oficial] Desde junio de 2026, en [Listing conversion analysis](https://support.google.com/googleplay/android-developer/answer/9859173?hl=en) predominan los clics de usuarios únicos en instalar, abrir o prerregistrarse. Para adquisiciones completadas usá *Grow users*, *Statistics* o exportaciones. Separá usuarios nuevos de los que vuelven. |
| Falta una campaña | [Hecho-oficial] Para [ver la campaña](https://developer.apple.com/help/app-store-connect-analytics/acquisition/campaign-links/) deben pasar al menos 24 horas y cinco usuarios distintos deben descargar por primera vez. Además, cada métrica necesita alcanzar cinco en el período elegido. | [Hecho-oficial] En [Play Console](https://support.google.com/googleplay/android-developer/answer/9859173?hl=en) filtrá por *Ads and referrals* para ver la fuente UTM. Podés desglosar por campaña. Un segmento pequeño puede quedar en *Other*. |
| País | [Hecho-oficial] El [país de la venta](https://developer.apple.com/help/app-store-connect/reference/reporting/financial-report-fields) depende de la tienda de la cuenta Apple del comprador. | [Hecho-oficial] En [adquisición](https://support.google.com/googleplay/android-developer/answer/9859173?hl=en) se usa el país de registro de la cuenta Google. En [suscripciones](https://developers.google.com/android-publisher/api-ref/rest/v3/purchases.subscriptionsv2), `regionCode` informa el país de facturación al otorgarla. La [orden](https://developers.google.com/android-publisher/api-ref/rest/v3/orders) tiene su propio `buyerAddress.buyerCountry`. |

**[Hipótesis]** Etiquetá por separado «tienda US», «facturación US» y «sesión web de EE. UU.». No deduzcas domicilio ni lugar físico de una cuenta. Cuando el cruce campaña × territorio queda oculto, ampliá el intervalo o agrupá variantes para la próxima ronda. Conservá «sin desglose» en la medición original.

## Separar la prueba gratis, el primer pago y las renovaciones

### App Store

1. **[Hecho-oficial]** En [Subscriptions](https://developer.apple.com/help/app-store-connect-analytics/monetization/subscriptions), la tasa de paso a pago usa las pruebas **terminadas**. El [informe detallado de eventos](https://developer.apple.com/documentation/analytics-reports/subscription-event.md) incluye campaña, territorio y tipo de evento. Permite distinguir inicios, conversiones y renovaciones agregadas. La columna de campaña falta en la versión estándar. Los datos diarios pueden tardar hasta tres días en completarse.
2. **[Hecho-oficial]** En [App Store Purchases](https://developer.apple.com/documentation/analytics-reports/app-store-purchase.md), una cuenta que pagó puede aparecer en varias filas. Los usuarios pagadores no se suman entre filas. La fecha de descarga puede quedar vacía si pasaron más de 30 días. El [informe detallado](https://developer.apple.com/documentation/analytics-reports/privacy.md) aplica umbrales y agrega ruido estadístico incluso a las cifras de ventas e ingresos. [Hipótesis] Usá esa vista para comparar tendencias. Para cerrar el mes, conciliá con el [informe financiero por territorio, ventas y devoluciones](https://developer.apple.com/help/app-store-connect/reference/reporting/financial-report-fields).
3. **[Hecho-oficial]** El [Subscriber ID](https://developer.apple.com/help/app-store-connect/reference/reporting/subscriber-report) puede reiniciarse después de cancelar todas las suscripciones y pasar 180 días sin volver, o por una transferencia de app. Si la app tiene cuentas propias, el UUID opcional [appAccountToken](https://developer.apple.com/documentation/appstoreserverapi/appaccounttoken.md) se devuelve en la información de compra y renovación. [Hipótesis] Mantenelo en el sistema privado de compras. No equivale a `ct` ni permite recuperar por sí solo el video de origen.

### Google Play

1. **[Hecho-oficial]** [Install Referrer](https://developer.android.com/google/play/installreferrer/library) proporciona la referencia y las marcas de tiempo del clic y del inicio de la instalación. Google recomienda consultarlo una sola vez al primer arranque y cerrar la conexión. El dato está disponible por 90 días y puede cambiar al reinstalar. [Hipótesis] Esa duración no define la ventana comercial para atribuir ventas. Conservá solo etiquetas válidas y registrá por separado «sin referencia» y «servicio no disponible».
2. **[Hecho-oficial]** Al recibir una [notificación de suscripción](https://developer.android.com/google/play/billing/lifecycle/subscriptions), obtené el estado con `purchases.subscriptionsv2.get` desde el servidor. La [respuesta](https://developers.google.com/android-publisher/api-ref/rest/v3/purchases.subscriptionsv2) identifica pruebas técnicas con `testPurchase`, puede incluir un identificador de cuenta ofuscado y trae el último pedido exitoso por ítem cuando corresponde. Un cambio de plan puede vincularse con la compra previa mediante `linkedPurchaseToken`.
3. **[Hecho-oficial]** En [Orders](https://developers.google.com/android-publisher/api-ref/rest/v3/orders), revisá fase gratuita, importe, estado y devoluciones totales o parciales. Los [informes financieros](https://support.google.com/googleplay/android-developer/answer/2482017?hl=en) separan cargos, devoluciones y comisiones. [Hipótesis] Actualizá la misma orden ante notificaciones repetidas y conservá el historial de pedidos. El último pedido exitoso no alcanza para reconstruir toda la vida de la suscripción.

### Regla de medición con datos ficticios

**[Hipótesis]** En una app Android con cuentas propias y una sola suscripción, guardá la campaña válida al activar la cuenta, si tu implementación y permisos lo permiten. Definí antes de empezar el plazo de observación desde la activación. Contá una cuenta una vez si su primer pago confirmado corresponde a EE. UU. y conserva un importe positivo tras las devoluciones al corte. Una renovación suma ingresos de esa cuenta. Una compra sin vínculo con la campaña sigue en el total general. Excluí pruebas técnicas. Si el cruce solo existe en informes agregados, informá esa limitación y evitá asignar compras individuales.

**[Cálculo propio]** Supongamos que se pudieron vincular todas las cuentas de una variante y que el gasto atribuible fue de USD 90. Las cuentas se activaron en la misma semana, con pruebas iniciadas en distintos días. Se confirmó el país de facturación de las compras. Es un corte preliminar hasta que venzan todas las pruebas. Las renovaciones corresponden a dos compradores que conservaron su primer pago.

| Dato ficticio | Resultado |
|---|---|
| 12 pruebas iniciadas, 4 aún vigentes | 8 terminadas |
| 4 primeros pagos de las 8 terminadas | 50% de conversión bruta de pruebas terminadas |
| 1 de esos primeros pagos se devolvió por completo | 3 compradores nuevos netos al corte |
| 2 renovaciones adicionales | 6 cargos en total antes del reembolso |
| Costo por comprador nuevo neto | USD 90 ÷ 3 = **USD 30** |

**[Cálculo propio]** Dividir USD 90 por seis cargos daría USD 15 por cargo. Ese importe es un 50% menor que el costo por comprador nuevo neto. [Comparador de campañas](../docs/alcance.html) · [Prueba del primer cobro](../experimentos/primer-cobro.md).

## Privacidad y pauta

**[Hecho-oficial]** Para anuncios compatibles, [AdAttributionKit](https://developer.apple.com/app-store/ad-attribution/) distingue instalación hasta 30 días después de un clic o hasta 24 horas después de una impresión apta sin clic. Son ventanas distintas de los enlaces de campaña de Analytics. AdAttributionKit por sí solo no requiere el permiso de seguimiento. [Apple](https://developer.apple.com/support/user-privacy-and-data-use/) exige autorización ATT para rastrear según su definición o acceder al identificador publicitario desde iOS 14.5 y prohíbe generar huellas para identificar dispositivos. [Google Play](https://support.google.com/googleplay/android-developer/answer/10787469?hl=en) exige reflejar también las prácticas de los SDK de terceros en la declaración de seguridad de datos.

**[Hipótesis]** Nunca pongas correos, identificadores de cuenta o tokens de compra en los enlaces públicos. No sumes instalaciones que se adjudican la tienda y la red publicitaria. Si hay clics pero faltan descargas comprobables, revisá la ficha y la medición. Si hay altas y falta el primer pago, revisá oferta y facturación. Repetí la variante cuando el costo por comprador y el margen sigan cerrando tras renovaciones y devoluciones. Si no podés separar compradores nuevos por campaña, mantené abierta la decisión de aumentar el gasto.
