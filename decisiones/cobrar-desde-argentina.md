# Cómo cobrar desde Argentina al vender a EE. UU.

**14/12/2026 · Persona humana residente en Argentina.** La elección depende de quién vende, qué documento recibe el comprador y qué comprobante termina en el banco. La comisión de tarjeta es solo un componente. Confirmalo con un contador y con Comercio Exterior antes de empezar. [Preguntas](../argentina/impuestos-y-normativa.md#4-para-confirmar-con-el-contador-lista-para-llevar).

## 1. Qué probaría en orden

| Oferta | [Hipótesis] Primera opción y motivo al 14/12/2026 | Qué tiene que quedar probado antes de escalar |
|---|---|---|
| Servicios profesionales a una empresa | Cliente extranjero contratante → transferencia internacional en USD → cuenta propia en USD en banco local. Factura E cuando sea exportación de servicios. Evita depender de un mínimo de retiro. | [Nación](https://www.bna.com.ar/Personas/OperacionesConElExterior) o banco elegido confirma ordenante, concepto, documentación y aranceles externos. Si interviene un pagador, acreditar vínculo. No prometer ACH doméstico de EE. UU. a un CBU argentino. |
| Software B2B con varias renovaciones | Si hay software real y lo aprueban, [Paddle Invoicing](https://www.paddle.com/legal/terms) por transferencia o Checkout para tarjeta. Pueden variar la entidad de reventa y la documentación según país del cliente. | Aprobación del caso de IA, cuenta argentina que efectivamente admite wire en USD, conciliación y fecha de percepción. [Factura al revendedor](facturacion-mor.md). |
| Software autoservicio con poco volumen | [Polar](https://polar.sh/docs/features/finance/accounts) si aceptás la moneda local y se documenta el ingreso. [Creem](https://docs.creem.io/merchant-of-record/supported-countries) merece cotización por su menor mínimo frente a Paddle. | Obtener por escrito cómo llega a Argentina el dinero, si hay certificado cambiario para ARS y cómo cumplir la facturación argentina pese a las cláusulas de autofacturación. |
| Plantilla, guía o kit descargable | Evaluar [Gumroad](https://gumroad.com/help/article/66-gumroads-fees) con audiencia propia, o Polar si lo admite. | Costear tarjeta, impuesto, conversión, mínimo y documentación. [Gumroad](https://gumroad.com/prohibited) prohíbe el acceso a servicios de IA externos en los términos indicados en su punto 2. Un descargable debe ser genuino y autorizado. |
| App nativa | [App Store o Google Play](tiendas-moviles.md). | País del pagador legal, banco, primer giro, territorio de cada tienda e informe de ventas. |
| Canal | [YouTube y AdSense](youtube-adsense.md) con perfil real, datos fiscales aplicables y banco local. | Separar derechos, servicios a sponsors y ventas propias. Conciliar bruto, ajustes y retención. |

**[Hecho-oficial] 14/12/2026.** Una cuenta de [Stripe Payments](https://stripe.com/global) con negocio argentino no está disponible. La [elegibilidad de Managed Payments](https://docs.stripe.com/payments/managed-payments/eligibility) y la de un receptor de Stripe Connect son cosas diferentes. [Lemon Squeezy](https://www.lemonsqueezy.com/blog/saying-goodbye-to-lemon-squeezy) clausuró altas de tiendas el 16/11/2026 y anunció el fin del procesamiento para el 31/03/2027. No interpretar esa fecha futura como cierre ya ejecutado ni como garantía de acceso a Stripe.

**[Hipótesis] 14/12/2026.** Si el cliente exige Payoneer, pedí cotización personalizada y muestra del comprobante de origen. Dejá afuera Wise personal para cobros comerciales. Las transferencias locales en pesos, cuentas de cobro extranjeras y saldos cripto requieren justificación propia. No hay respaldo para dar por regularizada una exportación solo por declararla en impuestos. [Condiciones y costos](proveedores-y-costos.md) · [BCRA y pagos agregados](cambios-bcra.md).

## 2. Cuándo el precio cambia la decisión

**[Cálculo propio] 14/12/2026.** Suscripción en USD en [Paddle Checkout](https://www.paddle.com/pricing), con tarjeta de EE. UU. Sin sales tax adicional, cambios de moneda ni incidencias. Saldo por operación = 0,95 × precio − 0,50. La columna de ventas exige superar estrictamente los USD 100 de [§ 7.2](https://www.paddle.com/legal/terms). Última columna supone un [SWIFT de USD 15](https://www.paddle.com/help/manage/get-paid/is-there-a-fee-taken-for-payouts) por lote. No incluye gastos externos, contador, APIs, retenciones argentinas ni costos por devolución.

| Precio USD | Saldo por venta | Costo de checkout | Ventas al primer lote | Neto de ese lote tras SWIFT | Costo total del lote |
|---:|---:|---:|---:|---:|---:|
| 5 | 4,25 | 15,00% | 24 | 87,00 | 27,50% |
| 9 | 8,05 | 10,56% | 13 | 89,65 | 23,38% |
| 19 | 17,55 | 7,63% | 6 | 90,30 | 20,79% |
| 29 | 27,05 | 6,72% | 4 | 93,20 | 19,66% |
| 49 | 46,05 | 6,02% | 3 | 123,15 | 16,22% |
| 99 | 93,55 | 5,51% | 2 | 172,10 | 13,08% |
| 119 | 112,55 | 5,42% | 1 | 97,55 | 18,03% |
| 149 | 141,05 | 5,34% | 1 | 126,05 | 15,40% |

**[Cálculo propio] 14/12/2026.** Cuatro clientes a USD 29 generan USD 116, acreditan USD 108,20 en plataforma y quedarían en USD 93,20 si se aplica el cargo. Con un cliente a USD 29, el saldo es USD 27,05 antes de retiro. A igual ticket, un lote de 20 pagos deja USD 526 y baja el costo del circuito supuesto a 9,31%. El giro no se vuelve inmediato al superar el mínimo. [Calendario](https://www.paddle.com/help/manage/get-paid/when-and-how-do-i-get-paid).

**[Hipótesis] 14/12/2026.** Para un SaaS técnico, probá una licencia trimestral o anual si el valor lo justifica. Ejemplo didáctico, un período prepago de USD 149 permite superar el umbral con una operación, con obligación de entregar todo el período y gestionar cancelaciones. Revisar el [tratamiento de anticipos en el relevamiento BCRA](comex-plataformas.md). No aumentes el precio ni retengas fondos solo para alterar el reloj cambiario. [Calendario y vencimientos](cambios-bcra.md).

## 3. Alternativas que faltaban en la base

- **[Hecho-oficial] 14/12/2026.** [Creem lista Argentina para transferencia bancaria](https://docs.creem.io/merchant-of-record/supported-countries). [Precio](https://www.creem.io/pricing) 3,9% + USD 0,40 y [retiros](https://docs.creem.io/merchant-of-record/finance/payouts) desde USD/EUR 50 a pedido. Solicitar del 1 al 14 UTC programa el día 15 y del 15 a fin de mes, el 1 siguiente. Costo bancario mayor entre 7 USD/EUR y 1% del desembolso, eventual conversión del socio bancario aparte. Existen cargos adicionales por afiliación, reparto y recuperación de carrito.
- **[Hecho-oficial] 05/08/2026, revisado 14/12.** El [contrato de Creem, §§ 8.1, 8.2 y 10](https://www.creem.io/terms) prevé autofacturación, compromiso de no emitir factura separada a Creem por los retiros y tres días hábiles para objetar el documento. En cambio, [Paddle, § 7.3](https://www.paddle.com/legal/terms), contempla la obligación local de facturar.
- **[Hipótesis] 14/12/2026.** Antes de optar por Creem, pedir cómo compatibilizar la cláusula con una E argentina obligatoria, sin reclamar doble pago. Que la lista diga banco no prueba que su socio liquide USD en una caja de ahorro local. [Regla argentina](facturacion-mor.md).
- **[Cálculo propio] 14/12/2026.** Dos operaciones de USD 29 a [tarifa base Creem](https://docs.creem.io/merchant-of-record/finance/payouts) dejan 2 × (29 − 1,131 − 0,40) = USD 54,938. Tras USD 7, aproximadamente **USD 47,94** antes de FX. Si se retiran cuatro, quedan unos **USD 102,88**. Puede variar por redondeo. No prueba pago real.
- **[Hecho-oficial] 14/12/2026.** [FastSpring](https://developer.fastspring.com/docs/receive-payouts) documenta retención inicial de seguimiento de 45 días, demora estándar de liquidación de transacciones de 14 días, mínimo por defecto de USD 100, pago habitual el 15 y fin de mes y 2,5% si cambia moneda entre tienda y desembolso. No sumar automáticamente las dos demoras. [Su portal](https://developer.fastspring.com/docs/payout-portal-overview) no incluye Argentina entre las regiones de pago bloqueadas. [Precio comercial](https://fastspring.com/pricing/) a cotizar. [Configuración](https://developer.fastspring.com/docs/set-up-your-payout-account). Sin aprobación comprobada de persona humana ni USD a banco argentino.
- **[Hecho-oficial] 01/10/2026 y consulta 14/12.** [Rebill admite postulación de monotributistas argentinos](https://support.rebill.com/es/articles/6656679884-how-to-activate-your-account-as-a-monotributista-argentina) y [anuncia tarjetas en USD en EE. UU.](https://www.rebill.com/es/compare/dlocal). Es una comparación comercial del vendedor. No confirmé que ese producto esté habilitado para una misma cuenta argentina ni el costo, la liquidación o que asuma el rol de MoR.
- **[Hipótesis] 14/12/2026.** Dejar a [Dodo](proveedores-y-costos.md) como segunda cotización si Paddle no aprueba. Para una venta B2B cara, priorizá la compatibilidad documental y el cobro en USD. Si esa vía falla, renegociá pago directo con el comprador cuando seas quien vende directamente. No desvíes por fuera de una plataforma una operación que ya esté contratada con ella.

## 4. ¿Cuándo ahorraría con Stripe y una LLC?

**[Cálculo propio] 14/12/2026.** Comparación de cobro recurrente a USD 29. [Stripe Payments de EE. UU.](https://stripe.com/pricing) 2,9% + USD 0,30 para tarjeta doméstica más [Stripe Billing por uso](https://stripe.com/billing/pricing) 0,7% = USD 1,344 por pago. [Paddle](https://www.paddle.com/pricing) USD 1,95. Diferencia teórica **USD 0,606 por operación**. La comparación anterior con solo USD 1,14 omitía Billing en una suscripción que usa ese producto. Para un pago único sin Billing el costo de Stripe sería USD 1,141. No son servicios equivalentes.

| Costo incremental anual supuesto | Pagos de USD 29/año para cubrirlo por comisiones | Promedio mínimo de pagos mensuales enteros constantes |
|---:|---:|---:|
| USD 500 | 826 | 69 |
| USD 900 | 1486 | 124 |
| USD 1500 | 2476 | 207 |

**[Cálculo propio] 14/12/2026.** Redondear hacia arriba costo incremental / 0,606. USD 500 reproduce solo agente Atlas y tasa Delaware en renovación. USD 900 aproxima constitución Atlas y primer vencimiento. USD 1.500 es una sensibilidad elegida, sin atribuirla a un presupuesto. [Base de costos](llc-argentina-eeuu.md). Para estimar tu umbral, al numerador sumá CPA, contador argentino adicional, software, altas y obligaciones fiscales en destino. Restá costos fijos evitados, por ejemplo 12 giros de USD 15 solo si realmente los evitás. Al denominador restá por venta las diferencias de impuestos indirectos a gestionar, fraude, conversiones y soporte. Si queda en cero o negativo, las comisiones por sí solas nunca pagan la estructura.

**[Hipótesis] 14/12/2026.** Reconsideraría la sociedad si existe contrato o requisito de facturación que lo justifique y un presupuesto binacional cerrado. No existe un MRR universal que lo decida. [Qué validar si exigen W-9](estructura-legal.md) · [casos comparables](../casos/latam-verificados.md).
