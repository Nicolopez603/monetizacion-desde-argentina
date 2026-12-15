# Cómo cobrar desde Argentina a clientes de EE. UU.

**14/12/2026.** Acceso consolidado a las dos ramas del repositorio. Los detalles de bancos, contratos y comisiones se mantienen en las fichas enlazadas. [Tabla de decisión](../sintesis/que-modelo-elegir.md) · [comparación con números](../decisiones/cobrar-desde-argentina.md).

## 1. Merchant of Record (MoR) la ruta sin LLC para software

**[Hecho-oficial] 14/12/2026.** [Paddle](https://www.paddle.com/legal/terms), [Polar](https://polar.sh/legal/master-services-terms) y [Gumroad](https://gumroad.com/terms) documentan reventa bajo sus respectivos términos. El comprobante que recibe el consumidor se distingue del documento entre desarrollador y revendedor. [Cómo identificar destinatario y base de la E](../decisiones/facturacion-mor.md).

| Cuando importa… | Qué verificar al 14/12/2026 |
|---|---|
| Conservar USD | [Hipótesis] [Paddle por wire](../decisiones/proveedores-y-costos.md) es candidato sujeto a aceptación y confirmación bancaria. [Polar](https://polar.sh/docs/features/finance/accounts) exige moneda local, [Gumroad](https://gumroad.com/help/article/13-getting-paid) indica ARS. |
| Primer pago chico | [Cálculo propio] [Cuatro cobros por USD 29](../decisiones/cobrar-desde-argentina.md) superan el mínimo de Paddle. Dos superan el de Creem. Polar tiene un umbral menor, con retiro y conversión propios. |
| IA, texto, voz, imagen o video | [Hecho-oficial] Las [políticas por proveedor](../decisiones/proveedores-y-costos.md) distinguen revisión reforzada y prohibiciones. [Hipótesis] Enviá una demo, la política de uso, controles de consentimiento y un ejemplo de resultado antes de integrar. |
| Nuevas altas | [Hecho-oficial] [Lemon Squeezy](https://www.lemonsqueezy.com/blog/saying-goodbye-to-lemon-squeezy) ya no admite nuevas tiendas. [Stripe Managed Payments](https://docs.stripe.com/payments/managed-payments/eligibility) requiere negocio en país admitido. |
| Segunda opción | [Hecho-oficial] [Dodo](../decisiones/proveedores-y-costos.md) y [Creem, FastSpring o Rebill](../decisiones/cobrar-desde-argentina.md) tienen condiciones distintas. Un listado de países no garantiza que tu banco acepte la documentación. |

## 2. Servicios y cuentas receptoras

**[Hipótesis] 14/12/2026.** Para consultoría o implementación, pediría una transferencia internacional del cliente a la cuenta local propia. Si pide Payoneer, pedí cotización dentro de la cuenta y acordá prueba de origen. Wise personal no es una base para ventas comerciales. [Tarifas y límites](../decisiones/proveedores-y-costos.md). [Qué hacer después de 20 días y qué activa 90 días](../decisiones/cambios-bcra.md).

**[Hipótesis] 14/12/2026.** Para alternativas registradas en la primera ronda, conservá como referencia los [medios de Deel](../foros/r-devsarg.md), los [cargos de PayPal](https://www.paypal.com/ar/webapps/mpp/merchant-fees) y [otros relatos argentinos](../foros/reddit-devsfinanzas.md). No trasladaría el precio de una ruta promocional, una tarifa de consumidor o la experiencia de un tercero a un checkout comercial propio sin cotización completa.

## 3. Ruta LLC en EE. UU.

**[Hipótesis] 14/12/2026.** Compará el costo completo de mantener la entidad con el valor de un contrato o el ahorro de comisiones. Incluí impuestos de destino, agente, preparación fiscal y tiempo. [Análisis LLC](../decisiones/llc-argentina-eeuu.md) · [umbral por ticket](../decisiones/cobrar-desde-argentina.md) · [relatos y corrección de costos](../foros/reddit-devsfinanzas.md).

## 4. Tiendas y contenido

**[Hipótesis] 14/12/2026.** Para apps, revisá [Play y Apple](../decisiones/tiendas-moviles.md). Para videos, [cobro de AdSense, W-8 y retención](../decisiones/youtube-adsense.md). No apliques a software o servicios la tasa de regalías del YPP sin analizar la naturaleza de la operación. Confirmalo con un contador. [Lista](../argentina/impuestos-y-normativa.md#4-para-confirmar-con-el-contador-lista-para-llevar).
