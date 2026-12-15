# Fuentes a monitorear cada semana

**Pregunta que responde:** ¿qué comunidades, cuentas y páginas oficiales conviene revisar cada semana para que esta base no quede vieja?

*Armado el 14/12/2026. Rutina sugerida: 30–45 min por semana. Lo nuevo va al archivo de `foros/` que corresponda (con fecha y link) y, si cambia una decisión, también al archivo de decisión.*

## Oficiales (cambian reglas → actualizar los archivos de decisión)

| Fuente | Qué mirar | Archivo afectado |
|---|---|---|
| [BCRA, texto ordenado](https://www.bcra.gob.ar/archivos/Pdfs/Texord/t-excbio.pdf) y [comunicaciones posteriores](https://www.bcra.gob.ar/) | Revisar fecha del consolidado, 2.2, 2.8, 3.8.5, 3.14.1.2 y 5.8.2 | [BCRA](../decisiones/cambios-bcra.md) |
| [ARCA, monotributo y categorías](https://www.afip.gob.ar/monotributo/categorias.asp) | Topes nuevos (ago. y feb.), factura E | [normativa](../argentina/impuestos-y-normativa.md) |
| [Stripe global](https://stripe.com/global) + [Managed Payments](https://docs.stripe.com/payments/managed-payments/eligibility) | Si aparece Argentina | [cobros](../cobros/como-cobrar-desde-argentina.md) |
| [Polar, países](https://polar.sh/docs/merchant-of-record/supported-countries) y [precios](https://polar.sh/resources/pricing) | Payouts a Argentina, fees | [cobros](../cobros/como-cobrar-desde-argentina.md) |
| [Paddle, precios](https://www.paddle.com/pricing) · [Creem](https://www.creem.io/pricing) · [Dodo](https://dodopayments.com/pricing) | Fees y países | [cobros](../cobros/como-cobrar-desde-argentina.md) |
| [Blog de Lemon Squeezy](https://www.lemonsqueezy.com/blog/saying-goodbye-to-lemon-squeezy) | Migración (cierra el 31/03/2027) | [cobros](../cobros/como-cobrar-desde-argentina.md) |
| [Políticas de monetización de YouTube](https://support.google.com/youtube/answer/1311392?hl=en) | "Inauthentic content", cambios del YPP | [YouTube](../youtube/canal-angloparlante.md) |
| [Reglas de Show HN](https://news.ycombinator.com/showhn.html) | Cambios de reglas | [lanzamiento](../lanzamiento/como-lanzar-al-mercado-yanqui.md) |

## Comunidades (patrones y alertas → `foros/`)

| Comunidad | Búsqueda sugerida | Archivo |
|---|---|---|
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
| Antes del 31/03/2027 | [Hecho-oficial] Al 14/12/2026 [Lemon Squeezy](https://www.lemonsqueezy.com/blog/saying-goodbye-to-lemon-squeezy) anunció el fin del procesamiento. [Hipótesis] Confirmar exportación de registros, renovaciones, reembolsos pendientes y último giro. | [Cobros](../decisiones/cobrar-desde-argentina.md) |
| Cada cambio de producto, cuenta, contrato, país o medio de retiro | [Hipótesis] Volver a comprobar aprobación, moneda, pagador, tarifa y documento de ingreso para una misma venta. | [Matriz de producto](../decisiones/aprobacion-y-retiros.md) · [Cobro real](../experimentos/primer-cobro.md) |

## Comprobación del repositorio

**[Hipótesis]** Antes de integrar una actualización, ejecutar `python3 recursos/validar.py` desde la raíz del proyecto. El control local revisa el índice, las columnas de tablas, los enlaces internos, las anclas y la presencia de las referencias externas en el registro. No hace consultas de red. El resultado no demuestra que una página externa siga accesible ni que sus reglas estén vigentes.
