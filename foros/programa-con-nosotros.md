# Programa con Nosotros · elegir pasarela según el comprador

**Corte 14/12/2026.** [Secundario] El [archivo público de conversaciones](https://programaconnosotros.com/conversaciones?c=0005af0) presenta resúmenes del grupo, no los comprobantes ni las conversaciones completas. La URL puede abrir el listado general. Buscar el mes y el título indicados. La evidencia útil es qué alternativas se propusieron y qué se puede descartar al revisar las políticas.

| Fecha y título para ubicar el resumen | Recomendación del grupo | Verificación |
|---|---|---|
| [14/10/2025 · Procesadores de pago en Argentina](https://programaconnosotros.com/conversaciones?c=0005af0) | [Secundario] Ante el problema de Stripe, un participante mencionó que le había funcionado dLocal Go. Otro recomendó Polar desde Venezuela. | [Hecho-oficial] [dLocal Go, 08/09/2026](https://helpcenter.dlocalgo.com/es/articles/7229161-puedo-recibir-pagos-de-estados-unidos-y-europa) excluye cobros desde EE. UU. y Europa. La [lista de mercados del 02/10/2026](https://helpcenter.dlocalgo.com/es/articles/7229140-en-que-paises-puedo-vender-con-dlocal-go) distingue jurisdicción de la empresa y países de venta. [Polar](https://polar.sh/docs/features/finance/accounts) exige cuenta bancaria y moneda locales para el perfil. |
| [20/08/2026 · Plataformas para cobrar con cripto, Mercado Pago y tarjetas desde una app](https://programaconnosotros.com/conversaciones?c=0005af0) | [Secundario] Se sugirió Lemon Squeezy para el exterior. También se discutieron marketplaces con comisiones. | [Hecho-oficial] [Lemon Squeezy, 16/11/2026](https://www.lemonsqueezy.com/blog/saying-goodbye-to-lemon-squeezy) cerró altas de nuevas tiendas y anunció fin del procesamiento el 31/03/2027. La sugerencia quedó desactualizada en menos de tres meses. |
| [16/10/2026 · Cobrar trabajos freelance del exterior y pasarelas de pago locales](https://programaconnosotros.com/conversaciones?c=0005af0) | [Secundario] Se sugirieron Deel, Meru y pagos de clientes a una billetera. Se discutieron aparte las comisiones de Mercado Pago. | [Hipótesis] 14/12/2026. La conversación no documenta comprador estadounidense de software, comisión efectiva, cuenta de destino ni boleto de cambio. No se sostiene un ranking de costos. [Comparativa por operación](../decisiones/proveedores-y-costos.md). |

## Filtro reutilizable

**[Hipótesis] 14/12/2026.** Para una venta desde Argentina a EE. UU., hacer cuatro comprobaciones independientes antes de escribir la integración.

1. ¿Se admite al vendedor argentino bajo su figura real, persona humana o sociedad?
2. ¿Se acepta el medio de pago del **comprador de EE. UU.** para ese producto y modalidad de cobro?
3. ¿Qué entidad contrata, quién emite el documento de venta y quién envía el dinero?
4. ¿Qué banco, moneda, cargos, plazos y comprobantes tendrá el retiro?

**[Hipótesis] 14/12/2026.** El caso más útil es [dLocal Go](https://helpcenter.dlocalgo.com/es/articles/7229161-puedo-recibir-pagos-de-estados-unidos-y-europa). Que una empresa de EE. UU. pueda vender en otros mercados no significa que una empresa argentina pueda cobrar a residentes de EE. UU. por esa plataforma. Reconsiderar la exclusión ante un cambio documentado de cobertura para el origen del pago. Si la contraparte es un intermediario, confirmar el encuadre con un contador y el banco. [Control del primer cobro](../experimentos/primer-cobro.md) · [preguntas](../argentina/impuestos-y-normativa.md#4-para-confirmar-con-el-contador-lista-para-llevar).
