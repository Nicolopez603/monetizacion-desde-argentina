# Primer dólar, ventas mensuales y retención · cómo leer las muestras

**Revisión del 14/12/2026.** Se usa [Autorreportado] para una empresa que publica análisis de sus propias cuentas o clientes. Estos datos agregados son distintos de un extracto individual o una estadística oficial. Los tres proveedores venden servicios a quienes desarrollan o cobran software. No se identificó una serie que mida al mismo tiempo operación desde Argentina, residencia fiscal, comprador estadounidense y primer giro conciliado por modelo.

## Una venta y una cuenta con dinero disponible responden preguntas diferentes

| Pregunta | Evidencia | Límite de la comparación |
|---|---|---|
| ¿Qué proporción factura rápido tras constituir? | [Autorreportado] [Stripe Atlas, cohorte 2025](https://stripe.com/blog/stripe-atlas-startups-in-2025-year-in-review). Análisis de 23.000 empresas creadas en el año. El 20% cobró al primer cliente dentro de los primeros 30 días desde la incorporación. | Puede haber desarrollo, audiencia y ventas previas a la incorporación. Incluye muchos países. Stripe comercializa el servicio de constitución. |
| ¿Cuánto tarda el subgrupo rápido? | [Autorreportado] [Misma cohorte](https://stripe.com/blog/stripe-atlas-startups-in-2025-year-in-review). Entre quienes procesaron pagos dentro de los tres primeros meses, mediana de 34 días en 2025 frente a 38 en 2024. | El resto queda fuera de esa mediana. No usar «34 días» como plazo esperado para cualquier emprendimiento ni como plazo para recibir un giro local. |
| ¿Cuánto tarda una app que cruza un hito? | [Autorreportado] [RevenueCat 2026, hitos desde el lanzamiento](https://www.revenuecat.com/state-of-subscription-apps/). El total de categorías muestra 58 días de mediana para USD 1.000 mensuales y 109 para USD 10.000. | Mirar a la vez la proporción que alcanza cada hito. Son aplicaciones de suscripción de una plataforma, con diferencias de adquisición, madurez, precios y geografía. |
| ¿Cuánto cuesta sostener la base? | [Autorreportado] [ChartMogul, noviembre 2026](https://chartmogul.com/benchmarks/). Mediana mensual de bajas de clientes 5,6% y de pérdida de MRR 5,8%. Retención anual de clientes 57,8%. | Las medianas de métricas distintas no describen una empresa única. Serie dinámica, global. Cambia por ingreso medio por cuenta. |

## El sesgo de mirar solo a quienes llegaron

**[Autorreportado]** [RevenueCat, State of Subscription Apps 2026](https://www.revenuecat.com/state-of-subscription-apps/), secciones de tiempo al hito y porcentaje de apps nuevas que lo alcanzan en sus dos primeros años. Lectura del 14/12/2026.

| Categoría | Mediana de días hasta USD 1.000 al mes entre quienes llegan | Alcanzan USD 1.000 al mes | Alcanzan USD 10.000 al mes |
|---|---:|---:|---:|
| Conjunto | 58 | 17,3% | 4,6% |
| Juegos | 32 | 20,0% | 8,9% |
| Negocios | 113 | 14,7% | 1,6% |

**[Cálculo propio]** Como escala visual, en 1.000 apps hipotéticas con esas proporciones agregadas, 173 llegarían a USD 1.000 mensuales y 46 a USD 10.000. No se suman esos dos grupos. Para 1.000 apps de negocios serían 147 y 16 respectivamente. Es una traducción aritmética de la muestra, no una proyección para Argentina.

**[Autorreportado]** [RevenueCat 2026](https://www.revenuecat.com/state-of-subscription-apps/), mira dos cortes de conversión. El capítulo de sede del desarrollador y el capítulo del embudo por geografía presentan indicadores parecidos. En este último la mediana de descarga a pago a 35 días para Norteamérica es **2,56%** y el percentil 90 alcanza 11,3%. Ninguno identifica compradores estadounidenses de un desarrollador argentino en forma aislada.

**[Cálculo propio]** Con 5.000 descargas y una tasa simulada de 2,56%, se obtienen 128 pagadores en esa ventana. Multiplicar por el precio de lista deja fuera planes, devoluciones, baja, comisión, retención y fecha de liquidación. [Tiendas](../decisiones/tiendas-moviles.md).

## Un SaaS necesita reemplazar bajas antes de crecer

**[Autorreportado]** [ChartMogul, noviembre 2026](https://chartmogul.com/benchmarks/). En su corte por precio, con ingreso medio por cuenta inferior a USD 25, la mediana de baja mensual de clientes es 6%. Por encima de USD 1.000 resulta 3,6%. El informe es descriptivo y no demuestra que subir el precio reduzca la baja.

**[Cálculo propio]** Supuestos de 200 suscriptores a USD 19 y 6% de bajas en el período, sin variaciones de tarifa. Ingreso mensual inicial de USD 3.800. Se pierden 12 clientes y USD 228 de ingreso recurrente. Hacen falta 12 altas del mismo precio solo para recuperar el punto de partida. Otra modalidad con cobro anual exige observar renovación por cohorte y separar caja anticipada de ingreso devengado.

## Registro mínimo para replicar

**[Hipótesis] 14/12/2026.** Por cada producto y país guardar fecha de primera muestra, primera oferta con precio, pago real de tercero, activación, saldo liberado, giro, acreditación documentada, primer uso repetido y primera renovación. Registrar también los que siguen sin vender con fecha de última observación. Conservar muestra y denominador al calcular tasas. [Primeros pagos narrados por sus autores](que-modelo-elegir.md) · [Directorio argentino y limitaciones](../casos/trustmrr-argentina-2026-12-14.md) · [Operación por operación](../experimentos/primer-cobro.md).

## Dos controles para interpretar relatos individuales

**[Autorreportado] 14/12/2026.** El autor de [r/Entrepreneur](../foros/r-entrepreneur.md) mide siete años desde su primer intento, con varios proyectos. En [r/juststart](../foros/r-juststart.md), un editor informa un aumento mensual de ingresos con tráfico casi estable. Ninguno acredita resultados específicos de Argentina.

**[Hipótesis]** Registrar a quienes siguen sin ventas al final del período. Para cada oferta, publicar la proporción que vendió dentro de la ventana junto al tiempo entre quienes vendieron. Para ingresos por contenido, medir además qué porcentaje desaparece si se pierde la URL de mayor rendimiento.
