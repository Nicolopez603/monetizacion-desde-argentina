# Fuentes a monitorear cada semana

**Pregunta que responde:** ¿qué comunidades, cuentas y páginas oficiales conviene revisar cada semana para que esta base no quede vieja?

*Armado el 14/12/2026. Rutina sugerida: 30–45 min por semana. Lo nuevo va al archivo de `foros/` que corresponda (con fecha y link) y, si cambia una decisión, también al archivo de decisión.*

## Criterios para proponer un cambio

**[Hipótesis]** Comparar con la versión de `main` vigente y con las propuestas abiertas. La primera muestra de control se conserva en [14/12/2026](revisiones/2026-12-14.md). Una consulta nueva a contenido idéntico no actualiza la vigencia del resto de la guía.

| Área | Evidencia mínima para corregir | Regresión que hay que probar |
|---|---|---|
| Cambios e impuestos | Texto actualizado, norma modificatoria, erratas, fecha efectiva, jurisdicción y tipo de sujeto. | [Calendario cambiario](../decisiones/cambios-bcra.md), [Factura E](../decisiones/facturacion-mor.md), [ARCA](../decisiones/normativa-argentina.md), [IRS](https://www.irs.gov/instructions/i5472) y [LLC](../decisiones/llc-argentina-eeuu.md). |
| Comisiones | Contrato o ayuda oficial por país, modalidad, moneda, vigencia y nivel de cuenta. | [Matriz](../decisiones/proveedores-y-costos.md), calculadoras, ejemplos y consulta para IA. Verificar umbral exacto, un centavo menos y más. |
| Plataformas y creadores | Tipo de ingreso, residencia, fecha y versión del programa según el proveedor. | [YouTube](../decisiones/youtube-adsense.md) y [tiendas](../decisiones/tiendas-moviles.md). Diferenciar estimación, pago y evidencia bancaria. |
| Redes desde Argentina | Revisar [políticas de plataforma y casos argentinos](../redes-sociales/README.md). Comprobar región, cuenta, denominador, período y atribución. | [TikTok](../redes-sociales/tiktok/creator-rewards.md), [Shop y segmentación](../redes-sociales/tiktok/shop-y-publicidad.md), [módulos de YouTube del 31/01 y 01/02/2027](../redes-sociales/youtube-shorts.md), [Meta](../redes-sociales/instagram.md), [medición](../redes-sociales/experimento.md). |
| Experiencias | Fuente pública primaria con fecha, contexto y afirmación atribuible. | No duplicar anuncios. Separar afiliación, cifras autodeclaradas y pagos verificables. Un testimonio no corrige una ley. |

**[Hipótesis]** Abrir una propuesta solo cuando haya una diferencia sustantiva verificada. Para cada cambio, incluir fecha, hecho anterior, nueva evidencia, alcance, fuente directa, archivos afectados, pruebas y dudas pendientes. Si una página falla, registrarla como inaccesible en el informe de cobertura. Si todo coincide, informar el resultado sin modificar archivos. Las propuestas requieren revisión humana antes de incorporarse. [Cómo verificar y regenerar](../CONTRIBUTING.md).

## Oficiales (cambian reglas → actualizar los archivos de decisión)

| Fuente | Qué mirar | Archivo afectado |
|---|---|---|
| [BCRA, texto ordenado](https://www.bcra.gob.ar/archivos/Pdfs/Texord/t-excbio.pdf) y [comunicaciones posteriores](https://www.bcra.gob.ar/) | Revisar fecha del consolidado, 2.2, 2.8, 3.8.5, 3.14.1.2 y 5.8.2 | [BCRA](../decisiones/cambios-bcra.md) |
| [ARCA, monotributo y categorías](https://www.afip.gob.ar/monotributo/categorias.asp) | Topes nuevos (ago. y feb.), factura E | [normativa](../argentina/impuestos-y-normativa.md) |
| [COMARB, resoluciones y vencimientos](https://www.ca.gob.ar/resoluciones/resoluciones/gr) | SIFERE, SIRCREB, SIRCUPA, SIRTAC y feriados nuevos | [agenda](../argentina/agenda.md) · [jurisdicciones](../argentina/jurisdicciones.md) |
| [Stripe global](https://stripe.com/global) + [Managed Payments](https://docs.stripe.com/payments/managed-payments/eligibility) | Si aparece Argentina | [cobros](../cobros/como-cobrar-desde-argentina.md) |
| [Wise Argentina](https://wise.com/ar/availability/) y [precios](https://wise.com/ar/pricing/) | Apertura, saldos, datos de cuenta, rail y tarifa; no confundir recepción exterior con ingreso local | [billeteras](../decisiones/billeteras-y-bancos.md) |
| [Polar, países](https://polar.sh/docs/merchant-of-record/supported-countries) y [precios](https://polar.sh/resources/pricing) | Payouts a Argentina, fees | [cobros](../cobros/como-cobrar-desde-argentina.md) |
| [Paddle, precios](https://www.paddle.com/pricing) · [Creem](https://www.creem.io/pricing) · [Dodo](https://dodopayments.com/pricing) | Fees y países | [cobros](../cobros/como-cobrar-desde-argentina.md) |
| [Blog de Lemon Squeezy](https://www.lemonsqueezy.com/blog/saying-goodbye-to-lemon-squeezy) | Migración (cierra el 31/03/2027) | [cobros](../cobros/como-cobrar-desde-argentina.md) |
| [Políticas de monetización de YouTube](https://support.google.com/youtube/answer/1311392?hl=en) | "Inauthentic content", cambios del YPP | [YouTube](../youtube/canal-angloparlante.md) |
| [Google Play, estado de trader](https://support.google.com/googleplay/android-developer/answer/17594752?hl=en) | Plazo, clasificación, sanciones y datos públicos | [tiendas](../decisiones/tiendas-moviles.md) · [agenda](../argentina/agenda.md) |
| [Apple, impuestos y precios](https://developer.apple.com/news/) | Categoría SaaS, impuestos por storefront y efecto en precio o fondos | [tiendas](../decisiones/tiendas-moviles.md) |
| [Reglas de Show HN](https://news.ycombinator.com/showhn.html) | Cambios de reglas | [lanzamiento](../lanzamiento/como-lanzar-al-mercado-yanqui.md) |

## Comunidades (patrones y alertas → `foros/`)

| Comunidad | Búsqueda sugerida | Archivo |
|---|---|---|
| Redes, agregado el 15/12/2026 | Buscar evidencia de operadores en Argentina, con audiencia de EE. UU., gasto y ventas atribuibles. Excluir cuentas compradas como referencia para perfiles nuevos. | [Reddit](../foros/reddit-alcance.md), [X](../foros/x-alcance.md), [LinkedIn](../foros/linkedin-alcance.md), [ForoBeta](../foros/forobeta-alcance.md), [BlackHatWorld](../foros/blackhatworld-alcance.md) y [Shopify](../foros/shopify-alcance.md). |
| r/devsarg, r/devsfinanzas, r/merval, r/ImpuestosArgentina | "factura E", "SWIFT", "LLC", "Polar", "Paddle", "cobrar SaaS" (ordenar por nuevo) | [r-devsarg](../foros/r-devsarg.md) |
| r/SaaS, r/microsaas, r/startups | "merchant of record", "outside US", "first customers" | [r-saas](../foros/r-saas.md) |
| Indie Hackers | "Stripe not available", "merchant of record" | [indie-hackers](../foros/indie-hackers.md) |
| r/PartneredYoutube, r/NewTubers | "inauthentic", "demonetized", "sponsorship rate" | [r-partneredyoutube](../foros/r-partneredyoutube.md), [r-newtubers](../foros/r-newtubers.md) |
| Hacker News (API de Algolia) | "merchant of record", "Show HN" + nicho | [hacker-news](../foros/hacker-news.md) |
| r/digitalnomad, r/Entrepreneur, r/stripe, r/tax | "non-US LLC", "5472" | [r-digitalnomad](../foros/r-digitalnomad.md) |

## Cuentas de X

| Cuenta | Por qué | Cuidado |
|---|---|---|
| [@stripe](https://x.com/stripe) | Lanzamientos (Managed Payments) | Oficial |
| [@BlogDelContador](https://x.com/BlogDelContador) | Normativa argentina explicada | Secundario |
| [@mormonnegro](https://x.com/mormonnegro), [@uxbs_cris](https://x.com/uxbs_cris) | Founders hispanos con SaaS y métricas | Autorreportado |
| [@ytajourney](https://x.com/ytajourney) | Desmonetizaciones de YouTube | Autorreportado |
| [@fravarez](https://x.com/fravarez) | Discurso de "LLC para freelancers" | **Alerta**: hay mensajes como "olvidate de ARCA" |

## Datos verificados

- [TrustMRR Argentina](https://trustmrr.com/country/AR): cuántas startups argentinas superan US$1k o US$10k verificados.
- [RevenueCat State of Subscription Apps](https://www.revenuecat.com/state-of-subscription-apps/): benchmarks anuales.

## Fuera de la rutina (baja señal)

Warrior Forum, affLIFT, BlackHatWorld: solo para detectar estafas o tácticas prohibidas.

## Control agregado en diciembre de 2026

[Hipótesis] 14/12/2026. Antes de cada primer retiro, guardar la versión aceptada del contrato y comparar [precios y elegibilidad](../decisiones/proveedores-y-costos.md). Al actualizar ingresos de terceros, conservar el [corte original de TrustMRR](../casos/trustmrr-argentina-2026-12-14.md). Para una sociedad, agregar al calendario las [obligaciones fiscales de ambos países](../decisiones/llc-argentina-eeuu.md).

## Próximas revisiones por fecha y por evento

| Cuándo revisar | Qué comprobar | Capítulo |
|---|---|---|
| Antes del 01/03/2027 | [Hecho-oficial] Al 14/12/2026 [Google Play](https://support.google.com/googleplay/android-developer/answer/7645364) anuncia un cambio de vendedor en los territorios restantes. Verificar la implementación y la asignación de impuestos por separado. | [Rol de la tienda](../decisiones/precedentes-fiscales-mor.md) |
| Antes del 01/02/2027 | [Hecho-oficial] Al 21/12/2026 [Google Play](https://support.google.com/googleplay/android-developer/answer/17594752?hl=en) exige a todas las cuentas activas declarar estado de *trader*. Verificar clasificación y datos que serán públicos antes de enviar. | [Tiendas](../decisiones/tiendas-moviles.md) |
| Antes del 31/03/2027 | [Hecho-oficial] Al 14/12/2026 [Lemon Squeezy](https://www.lemonsqueezy.com/blog/saying-goodbye-to-lemon-squeezy) anunció el fin del procesamiento. [Hipótesis] Confirmar exportación de registros, renovaciones, reembolsos pendientes y último giro. | [Cobros](../decisiones/cobrar-desde-argentina.md) |
| Cada cambio de producto, cuenta, contrato, país o medio de retiro | [Hipótesis] Volver a comprobar aprobación, moneda, pagador, tarifa y documento de ingreso para una misma venta. | [Matriz de producto](../decisiones/aprobacion-y-retiros.md) · [Cobro real](../experimentos/primer-cobro.md) |

## Seguimiento de las pruebas de adquisición

**[Hipótesis] 15/12/2026.** En cada revisión, contrastá las fuentes de [admisión y pagos](../redes-sociales/monetizacion-argentina.md), [países seleccionables en anuncios](../redes-sociales/publicidad-desde-argentina.md), [atribución de tienda](../redes-sociales/atribucion-apps.md) y [enlaces de pago](../decisiones/checkout-movil-eeuu.md). Antes de enero revisá [California y publicidad](../lanzamiento/privacidad-y-publicidad.md) y [recaudaciones argentinas](../argentina/recaudaciones.md). Antes de febrero revisá el tratamiento de las descargas externas en Play y los módulos de [YouTube](../redes-sociales/youtube-shorts.md). Distinguir cambios vigentes de anuncios a futuro y conservar fechas de ambos.

**[Hipótesis]** Para mejorar la evidencia de las [diez prioridades](../fuentes/cobertura-argentina.md), preferir una operación con cliente estadounidense identificado por país, operador en Argentina, costo y cobro conciliado. Excluir casos de ubicación incierta, datos personales y material privado. El control documental no habilita el alta de cuentas, la contratación de campañas ni la publicación de comprobantes.

## Revisión semanal de las quince decisiones

**[Hipótesis] 15/12/2026.** Revisá las fuentes primarias de la [agenda](../argentina/agenda.md) y los próximos 45 días. Si aparece un cambio, documentá el texto anterior, la vigencia nueva y a quién afecta. Una fecha de rastreo o un error temporal no justifican un cambio. Abrí una propuesta solo por hechos verificados, sin integración automática.

| Área | Qué comparar al revisar las fuentes del capítulo |
|---|---|
| [Ensayos](../experimentos/distribucion-argentina.md), [casos](../casos/observatorio.md) y [comunidades](../foros/alcance-fuentes-descartadas.md) | Ubicación declarada, ventana, métrica, período y continuidad del mismo operador. |
| [Anuncios](../redes-sociales/anuncios-competencia.md), [producción](../redes-sociales/produccion.md) y [creadores](../redes-sociales/contratar-ugc.md) | Filtros disponibles, mercados, planes y derechos de pauta. |
| [Demanda](../sintesis/oportunidades-eeuu.md), [ASO](../lanzamiento/aso-eeuu.md) y [precio](../decisiones/precios-y-pruebas.md) | Datos nuevos de demanda, alternativas, métrica de tienda y cambios de precio. |
| [Afiliados](../decisiones/afiliados.md), [prospección](../lanzamiento/prospeccion-b2b.md) y [compraventa](../decisiones/compraventa-negocios.md) | Apertura, restricciones, plazos contractuales, protección de datos y tratamiento cambiario. |
| [IA](../decisiones/economia-ia.md), [IIBB](../argentina/mapa-federal.md) y [continuidad](../decisiones/continuidad.md) | Tarifas por unidad, textos ordenados, trámites, fechas de corte y procedimientos de migración. |

## Comprobación del repositorio

**[Hipótesis]** Antes de integrar una actualización, ejecutar `python3 recursos/validar.py` desde la raíz del proyecto. El control local revisa el índice, las columnas de tablas, los enlaces internos, las anclas y la presencia de las referencias externas en el registro. No hace consultas de red. El resultado no demuestra que una página externa siga accesible ni que sus reglas estén vigentes.

Si se modifica una ficha, sincronizá el JSON y su fuente en Markdown. Ejecutá `python3 recursos/herramientas.py`, `python3 recursos/exportar.py`, `python3 recursos/portal.py` y `python3 recursos/lector.py`. Confirmá la compilación con `--check` en los tres primeros. Corré `node pruebas/test-herramientas.cjs`, `node pruebas/test-saas.cjs`, `node pruebas/test-consulta.cjs`, `node pruebas/test-alcance.cjs`, `node pruebas/test-calculadoras.cjs docs/calculadoras.html` y `python3 -B -I ia/mcp/test_servidor.py`.
