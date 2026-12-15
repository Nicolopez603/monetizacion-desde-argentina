# X / Twitter — ronda 2 (14/12/2026)

[Actualización del 15/12/2026 · alcance desde Argentina y límites de la evidencia](x-alcance.md)

> [Autorreportado] Archivo de antecedentes, con el alcance de cada fuente. Lo anterior a 2025 puede estar desactualizado. Revisión del 14/12/2026 en [nuevas comunidades](../fuentes/comunidades.md), [casos](../casos/latam-verificados.md) y [correcciones](../fuentes/correcciones.md).


*Método: búsqueda en el archivo completo de X con el conector `x` (`searchPostsAll`), consultas en español e inglés.  Fechas de post en UTC (diferencia con ART ≤3 h). Todo lo de abajo es **[Autorreportado]** salvo que diga otra cosa. Ver también `foros/x-operadores.md` (pasada paralela con Context).*

## Señal
**BAJA-MEDIA.** Hay mucha autopromoción (vendedores de LLC, intermediarios "Stripe sin LLC", empleados de billeteras) y poco dato verificable. Sirve para detectar tendencias y productos nuevos, no para fijar costos ni reglas.

## Hallazgos por tema

### Polar
- @nicoproducto (03/12/2026) agradece a otro procesador "porque es el que más fácil me la hizo cuando tuve problemas con Polar" (hace ~1 año) y dice que Mercado Pago no le sirve para cobrar en todo LATAM. https://x.com/nicoproducto/status/2128602796517634114
- @nicoproducto (16/11/2026) eligió otro procesador "porque me dejaba cobrar servicios (cosa que Polar u otros procesadores no)". https://x.com/nicoproducto/status/2122396234988015842 → coincide con la política oficial de Polar, que excluye "human services" (ver verificación abajo).
- La búsqueda "Polar.sh" + Argentina dio 0 resultados; "Polar" + Argentina está dominada por ruido (oso polar, círculo polar).

### Paddle / Lemon Squeezy
- @nicoproducto (16/11/2026, 66 likes): "Van a dar de baja Lemon Squeezy para priorizar Managed Payments... Como Stripe no está disponible en Argentina, no tienen otra alternativa para darme". https://x.com/nicoproducto/status/2122389874120569333
- @kiwy_ai (18/11/2026): leyó los 89 posts top sobre el cierre de LS; el problema #1 es geografía (Turquía, EAU, India, **Argentina**, Colombia, Bangladesh, Túnez usaban LS porque Stripe no les funcionaba) y la salida sugerida, Stripe Managed Payments, tampoco les sirve. https://x.com/kiwy_ai/status/2123125762001690685
- @diazailan (18/11/2026): **Rebill** dice aceptar personas naturales/monotributistas para quienes usaban LS desde Argentina; "por ahora no ofrecemos Merchant of Record". Cuenta de la empresa → interés comercial. https://x.com/diazailan/status/2123165993723986380
- @eDigi777 (27/11/2026): "sin LLC suelen usar MoR (Lemon Squeezy / Paddle) o PayPal" — ya desactualizado respecto de LS. https://x.com/eDigi777/status/2126300617304097262

### Stripe Atlas / LLC
- @danielsebar (16/11/2026), experiencia propia con Atlas: ~USD 500 (LLC Delaware + EIN + agente + Stripe); desde el 2º año USD 100/año de agente registrado; "USD 300 anuales de fee en Delaware" y multas que él cita como "USD 20.000"; cobro de USD 700 le dejó USD 31 de fee y uno de USD 100 casi USD 5; recomienda single-member; dice que pidieron un número de EE.UU. (compró uno virtual ~USD 20/año). https://x.com/danielsebar/status/2122411115812663670 — **límites**: la multa que cita no coincide con la del Form 5472 (USD 25.000 según IRS, ver pendientes); no aclara qué fee de Delaware es.
- @blockenfy (27/11/2026): Stripe visitó Buenos Aires con la "Stripe Buenos Aires Community" en un "Startups Breakfast" sobre Atlas e incorporación en EE.UU. https://x.com/blockenfy/status/2126277054320583150 — muestra que Stripe tiene comunidad local, pero no implica que abra cuentas en AR.
- @fravarez (09/12/2026, 27 likes): "Stripe funciona en Brasil, México y en Argentina no existe". https://x.com/fravarez/status/2130704197221773481 — coincide con la lista oficial de Stripe. El mismo autor promueve LLC ("olvidate de ARCA", ya registrado en x-operadores) → sesgo.
- @AMCBUSINESSCONS (07/12/2026): "con una LLC sí... te la montamos nosotros" → vendedor. https://x.com/AMCBUSINESSCONS/status/2129866708508881344
- @wookiee_sith (13/12/2026) pregunta si conviene LLC siendo monotributista → la duda sigue abierta en la comunidad. https://x.com/wookiee_sith/status/2131919930568093917

### Intermediarios "Stripe sin LLC" (⚠️ revisar antes de usar)
- @enzo_tsx publicó ~12 respuestas casi idénticas el 08/12/2026 ofreciendo "checkout de Stripe desde Argentina sin LLC... te llega en pesos" (ej. https://x.com/enzo_tsx/status/2130362025536848247). Es promoción repetida en hilos ajenos. **No verificado**: no sé quién es el merchant of record ni a nombre de quién queda la cuenta. Antes de usarlo, pedir por escrito quién factura, quién retiene fondos y qué pasa si hay contracargos. No lo recomiendo sin eso.

### Wallbit
- @FacundoMarino1 (25/11/2026), que declara trabajar en Wallbit: recibir USD fee 0%, retirar "casi siempre 1%" final. https://x.com/FacundoMarino1/status/2125641749624136032 — empleado → no independiente.
- @rickso97 (08/12/2026): pide que Wallbit certifique ingresos para crédito bancario local. https://x.com/rickso97/status/2130324259079627100
- @MaiNoboshi (30/11/2026): lo usa "hasta para cobrar en Patreon" (con referido). https://x.com/MaiNoboshi/status/2127241627102261635

### Payoneer
- @federatier (08/12/2026): para trabajar desde Argentina al exterior "necesitás emitir factura de exportación"; recibir en Payoneer sin facturar no corresponde. https://x.com/federatier/status/2130410788565176811
- @techdolarblog (14/12/2026): comparación Payoneer vs Wise (solo título del post visible). https://x.com/techdolarblog/status/2132469833698557995

### Monotributo / exportación / A 8481
- @infomonotributo (11/12/2026): lo cobrado afuera cuenta para el monotributo; la factura E en dólares se convierte a pesos y suma para la categoría. https://x.com/infomonotributo/status/2131426474750001587
- @LatamFiscal (07/12/2026): el BCRA eliminó el límite de USD 36.000/año; ARCA convierte cada factura E a pesos y la suma al tope; si te pasás, pasás al régimen general. https://x.com/LatamFiscal/status/2130046732587196844
- @juanu1524 (20/11/2026): "Intiman a una jubilada monotributista para pagar el derecho de exportación de servicios de facturas de 2020 y 2021". https://x.com/juanu1524/status/2123872960515817877 → coincide con las intimaciones ARCA-DGA por 2020–21 ya registradas.
- Búsqueda "8481" + BCRA: 0 resultados.

### AdSense / W-8BEN
- Casi sin contenido argentino. @wayofzorro (09/12/2026): 30% de lo ganado con vistas de EE.UU. si cargaste info fiscal sin tratado; 24% del total mundial si no cargaste nada. https://x.com/wayofzorro/status/2130683136224690242 → coincide con la ayuda oficial de YouTube.
- @TheJerzWay (09/12/2026): Argentina no tiene tratado con EE.UU. → 30% en dividendos. https://x.com/TheJerzWay/status/2130565612850057704
- Varios posts avisan que los W-8BEN firmados en 2023 vencen el 31/12/2026 (p.ej. https://x.com/sarthakknl/status/2130503987724177533). [Hecho-oficial] Revisar la fecha de firma y excepciones según [IRS](https://www.irs.gov/instructions/iw8ben).

## Contradicciones con fuentes oficiales
- "LLC = olvidarte de ARCA" (fravarez) ✖ residente fiscal tributa renta mundial.
- Multa "USD 20.000" citada por danielsebar ✖ IRS: USD 25.000 por Form 5472 no presentado.

## Límites
Búsquedas por palabra clave: pueden perder posts que no usan esos términos. No leí hilos de respuestas completos.

## Cobrar por contenido en X desde Argentina después de septiembre de 2026

**[Hecho-oficial] 14/12/2026.** [Creator Revenue Sharing](https://help.x.com/en/using-x/creator-revenue-sharing) terminó el 07/09/2026. X cerró la inscripción al esquema anterior el 07/08 y empezó a habilitar solicitudes de miembros anteriores para [Original Content Rewards](https://help.x.com/en/using-x/original-content-rewards) el 08/09. La cifra de cinco millones ya no describe el ingreso a Original Content Rewards. **[Hecho-oficial] 15/12/2026.** Sí figura en la [política de Suscripciones](https://help.x.com/en/rules-and-policies/subscriptions-policy), en tres meses, junto con otros requisitos. [Comparación de programas y mínimos de pago](../redes-sociales/monetizacion-argentina.md). Argentina está en la lista publicada para el programa nuevo.

| Etapa | Qué muestra la fuente al 14/12/2026 |
|---|---|
| Solicitud | [Hecho-oficial] [Requisitos](https://help.x.com/en/using-x/original-content-rewards). Edad mínima de 18 años, cuenta personal o de negocio admitida, historial en regla, suscripción elegible, publicaciones originales, 500 seguidores verificados y 500.000 impresiones en Inicio de usuarios verificados en los últimos 90 días. Se excluyen las respuestas del cómputo. Hay revisión adicional. |
| Aceptación | [Hecho-oficial] [Ayuda de X](https://help.x.com/en/using-x/original-content-rewards). Se permite una apelación por solicitud rechazada. Si no prospera, se puede volver a solicitar después de 42 días, si se siguen cumpliendo los requisitos. |
| Devengamiento | [Hecho-oficial] [Impresiones calificadas](https://help.x.com/en/using-x/original-content-rewards). Cuenta una impresión única por cuenta Premium y publicación en Inicio, con al menos el 50% visible. No se pagan duplicadas, promocionadas, fraudulentas o artificiales. |
| Giro | [Hecho-oficial] [Calendario](https://help.x.com/en/using-x/original-content-rewards) cada dos semanas, mínimo publicado de USD 30. Para titulares fuera de EE. UU. requiere cuenta de cobro por Stripe y verificar identidad. El [contrato del 07/08/2026](https://legal.x.com/en/original-content-rewards-terms) permite cambios de calendario, descuenta costos de procesamiento y habla de superar el mínimo. No hay una tarifa fija publicada por mil impresiones en estas reglas. |

**[Hecho-oficial] 14/12/2026.** [X](https://help.x.com/en/using-x/original-content-rewards) excluye publicaciones creadas o publicadas por medios automatizados, copias apenas modificadas, recopilaciones sin aporte sustancial y contenido exclusivamente dedicado a enseñar a maximizar cobros o hablar de monetización, entre otras causas. Alterar artificialmente las métricas puede provocar pérdida de pagos pendientes y expulsión del programa según los [términos](https://legal.x.com/en/original-content-rewards-terms).

**[Hipótesis] 14/12/2026.** Para comparar X con YouTube, registrar por separado admisión, impresiones calificadas, pagos efectivos, costo del plan y ventas externas atribuibles. El [relato argentino de cobro en Brubank](reddit-devsfinanzas.md) corresponde a un período no precisado y no demuestra un retiro del programa actual. Reconsiderar la inversión en el plan si el perfil no admite la solicitud o si la estrategia depende enteramente de publicaciones automatizadas. Confirmá la documentación fiscal y bancaria con un contador. [Cuestionario](../argentina/impuestos-y-normativa.md#4-para-confirmar-con-el-contador-lista-para-llevar).
