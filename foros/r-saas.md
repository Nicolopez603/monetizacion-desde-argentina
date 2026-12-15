# r/SaaS (y r/startups): primeros clientes, lanzamientos y pagos sin Stripe

> [Autorreportado] Archivo de antecedentes, con el alcance de cada fuente. Lo anterior a 2025 puede estar desactualizado. Revisión del 14/12/2026 en [nuevas comunidades](../fuentes/comunidades.md), [casos](../casos/latam-verificados.md) y [correcciones](../fuentes/correcciones.md).


**Pregunta que responde:** ¿cómo consiguen sus primeros clientes los founders de SaaS chicos, qué rinde un lanzamiento y cómo cobran los que no tienen Stripe?

*Consultado el 14/12/2026 con Context (old.reddit). Hilos de 2026. Todo es **autorreportado**. *

## Hilos leídos

| Hilo | Fecha | Dato observado | Límites |
|---|---|---|---|
| [How long did your first 10 paying customers take?](https://www.reddit.com/r/SaaS/comments/1tn0q4f/how_long_did_your_first_10_paying_customers/) | 25/05/2026 | Plazos muy dispares. B2B mid-market: 2,5 años y US$500k de desarrollo hasta el primer cliente, después 15 clientes y US$50k ARR. Preventa: ~150 usuarios a £100 antes de lanzar. Referidos: "un año para 10 clientes" a US$100/mes. | Muestra autoseleccionada. No hay denominador de cuántos fracasaron. |
| [How did you get your first 10–100 paying users?](https://www.reddit.com/r/SaaS/comments/1qsvtbc/saas_founder_how_did_you_get_your_first_10100/) | 01/02/2026 | Lo que se repite: ayudar en comunidades de nicho (Reddit, Discord, foros), outbound directo a quien ya tiene el problema y "hacer cosas que no escalan". Un usuario dice que Product Hunt y LinkedIn fueron "tiempo perdido" al principio. | Varias respuestas promocionan su producto. |
| [Founders who launched on Product Hunt, MicroLaunch, Uneed… worth it?](https://www.reddit.com/r/SaaS/comments/1viwlmo/founders_who_launched_on_product_hunt_microlaunch/) | 08/08/2026 | PH: "mayormente una pérdida de tiempo" y semanas de spam de vendedores de promoción. 110 upvotes en PH contra 0 en Uneed después de pagar US$30. Valor principal: backlinks. | 71 comentarios. Mayoría negativa, sin métricas de ventas. |
| [Has anyone had a positive experience with Product Hunt?](https://www.reddit.com/r/SaaS/comments/1r5li21/has_anyone_actually_had_a_positive_experience/) | 15/02/2026 | Un caso: ~200 registros y contactos de prensa y partners semanas después ("tratalo como PR"). Consenso: sirve solo si tu cliente es otro builder. | Hay un relato de un VC que "quemó US$10k+" en PH, contado por un tercero. |
| [PAYMENT PLATFORMS??? WHICH ONE](https://www.reddit.com/r/SaaS/comments/1xx6d79/payment_platforms_which_oneee/) | 15/11/2026 | La decisión real es "MoR o no": Paddle, Polar o Creem se ocupan del impuesto; Stripe da más control, pero el impuesto queda a tu cargo. Quejas de soporte lento (Dodo) y de rechazos de Paddle. | Opiniones. |
| [MoR for a company outside US/EU? I'm in Brazil](https://www.reddit.com/r/SaaS/comments/1wvuhlx/mor_for_a_company_outside_useu_im_in_brazil/) | 02/10/2026 | Paddle rechazó al autor "sin decir por qué". Polar y Lemon Squeezy no pagan a Brasil. Alternativas citadas: Creem, Whop, Dodo. Un especialista en VAT recuerda el nexo económico de ~US$100k por estado en EE. UU. | Hay vendedores (AgentaOS se identifica como tal). Brasil ≠ Argentina: Polar **sí** lista a Argentina para payouts. |
| [r/startups: Polar as MoR from outside US/EU](https://www.reddit.com/r/startups/comments/1wmc5bg/using_polarsh_as_merchant_of_record_from_outside/) | 21/09/2026 | Founder de Kazajistán. Consejo: confirmá tu país en la lista de Stripe Connect y hacé un payout chico de prueba porque el tipo de cambio no se ve de antemano. | Una sola respuesta. |

## Patrones

1. **Los primeros clientes salen de conversaciones 1 a 1**, no de lanzamientos. Esto aparece en varios autores distintos.
2. **Product Hunt rinde poco** salvo que vendas a builders. Muchos lo ven como un ecosistema de founders que se venden entre sí.
3. **Si estás fuera de los países de Stripe, la decisión práctica es qué MoR te paga a tu país.** Los rechazos sin explicación (Paddle) y la calidad del soporte son riesgos reales.

## Alertas

- Muchos comentarios de r/SaaS son autopromoción, incluido un caso de herramientas de comentarios automáticos. La [política de spam de Reddit](https://support.reddithelp.com/hc/en-us/articles/360043504051-Spam) prohíbe bots que promocionan productos y el contenido repetido fuera de tema. [Hecho-oficial]
- **Lemon Squeezy cerró las altas de tiendas nuevas el 16/11/2026** y deja de procesar el 31/03/2027 ([blog oficial](https://www.lemonsqueezy.com/blog/saying-goodbye-to-lemon-squeezy)). Los hilos que lo recomiendan quedaron viejos. [Hecho-oficial]

## Qué aplicar

- [Lanzamiento](../lanzamiento/como-lanzar-al-mercado-yanqui.md): priorizá outbound y comunidades sobre PH.
- [Cobros](../cobros/como-cobrar-desde-argentina.md): elegí el MoR por el payout a Argentina y probalo con un monto chico.

## Ronda 4 · dos resultados opuestos en la revisión comercial

- **[Autorreportado] 10/02/2025.** [Una empresa de India relata seis semanas hasta la aprobación de Paddle](https://www.reddit.com/r/SaaS/comments/1im5ezn/a_6week_journey_to_getting_approved_by_paddle/). La web mencionaba consultoría ya inactiva, el alta se hacía dentro de otras aplicaciones y usaban dos dominios. Dicen que actualizaron la oferta, explicaron ambos dominios y aportaron video y capturas. No demuestra causalidad ni recepción de USD en Argentina.
- **[Autorreportado] 25/10/2026.** [Un desarrollador de complementos para crear juegos](https://www.reddit.com/r/SaaS/comments/1xex42z/do_not_use_dodo_payments_for_payments_of_your/) afirma que Dodo le bloqueó la cuenta antes del retiro y menciona una tasa de disputa de cero. Reproduce un mensaje referido al plazo desde la última transacción y sostiene que el saldo no se giró. No hay comprobantes suficientes para determinar la actividad autorizada ni el resultado contable final.
- **[Hecho-oficial] 14/12/2026.** [Paddle admite evidencia de propiedad y licencias para modificaciones de juegos](https://www.paddle.com/help/start/account-verification/what-is-domain-verification). [Dodo revisa si el producto entregado coincide con lo declarado](https://docs.dodopayments.com/miscellaneous/review-monitoring-policy). Las políticas de uno no determinan las del otro.
- **[Hipótesis] 14/12/2026.** Documentar dominios, titularidad del código, dependencia de terceros, derechos de distribución y recorrido real de compra. Si la empresa da consultoría y vende software, declarar ambas líneas y acordar por escrito qué puede cobrar por el proveedor. [Matriz y excepciones](../decisiones/aprobacion-y-retiros.md).
