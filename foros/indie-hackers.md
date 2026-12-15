# Indie Hackers (indiehackers.com) y r/indiehackers

**Pregunta que responde:** ¿qué hacen los indie hackers de países sin Stripe y qué patrones de distribución se repiten?

*Consultado el 14/12/2026 con Context. Autorreportado. *

## Cobertura honesta

- **r/indiehackers:** la búsqueda por pagos de founders fuera de EE. UU. con Context (último año) **no devolvió resultados**. No se leyó a fondo.
- [Autorreportado] **Indie Hackers, revisión del 14/12/2026.** La primera búsqueda de tres posts no encontró un caso argentino cuantificado. La [ampliación de esta búsqueda](casos-indie-hackers.md) ubica a Leandro Zubrezki, de Sync2Sheets, con un primer pago y cifras mensuales declaradas. La residencia y el uso actual de Paddle surgen de su [sitio](https://sync2sheets.com/about/).

## Posts leídos

| Post | Fecha | Dato observado | Límites |
|---|---|---|---|
| [Stripe doesn't issue merchant accounts in my country. I shipped a paid SaaS anyway](https://www.indiehackers.com/post/stripe-doesnt-issue-merchant-accounts-in-my-country-i-shipped-a-paid-saas-anyway-a74949fb58) | 15/09/2026 | Founder de Corea del Sur. Usa Polar como MoR, sin incorporarse en EE. UU. Tip técnico: poner el billing detrás de una interfaz (Stripe y Polar) para que cambiar de proveedor sea configuración y no reescritura. | Al final promociona su producto. No da volumen. |
| [China-based indie selling overseas: why I picked Paddle](https://www.indiehackers.com/post/china-based-indie-selling-overseas-why-i-picked-paddle-as-merchant-of-record-04e18ff32d) | sin fecha visible | Paddle overlay checkout, webhooks y login por magic link. Errores: un Price ID de prueba que quedó en producción y webhooks lentos que dejan al cliente sin acceso después de pagar. Con un MoR hay que ajustar los términos y la política de reembolso a su rol. | Sin métricas. |
| [$1,000 MRR in 72 hours… building distribution](https://www.indiehackers.com/post/1-000-mrr-in-72-hours-i-stopped-building-products-and-started-building-distribution-4fd06cf554) | sin fecha visible | "Great products don't win. Visible products do." | **Alerta:** el producto publica comentarios automáticos en X, LinkedIn y YouTube. Eso choca con las políticas de spam de las plataformas. Tomalo como ejemplo de lo que no conviene hacer. |

## Patrones

1. Los founders de países sin Stripe **usan un MoR sin crear una LLC** para arrancar (Corea con Polar, China con Paddle). Es el mismo patrón que en [r/SaaS](r-saas.md).
2. **Desacoplar el proveedor de pagos** aparece como buena práctica técnica. Lo refuerza el caso de HN de una cuenta Stripe cerrada ([hacker-news.md](hacker-news.md)).

## Qué aplicar

- En [primeros 90 días](../sintesis/primeros-90-dias.md): billing detrás de una interfaz desde el día 1.
- **Caso Corea del Sur** ("Stripe doesn't issue merchant accounts in my country", 15/09/2026, 26 votos/43 comentarios): usó **Polar como MoR** (también Paddle/LS), puso Stripe y Polar detrás de una misma interfaz de billing para poder cambiar por config. [Autorreportado] https://www.indiehackers.com/post/stripe-doesnt-issue-merchant-accounts-in-my-country-i-shipped-a-paid-saas-anyway-a74949fb58 — mismo problema que AR; patrón replicable. Límite: el autor promociona su producto.

## Tiempo hasta la primera venta o el primer ingreso

- [Autorreportado] [BuildBase, 06/09/2026](https://www.indiehackers.com/post/first-paying-customer-after-100-signups-and-months-of-zero-revenue-what-actually-moved-the-needle-396d8b0200). Tras más de 100 altas y meses sin ingresos, reporta su primer cliente en el plan de USD 99 mensuales. El post presenta el producto. No aporta fecha exacta de lanzamiento, depósito ni residencia del pagador.
- [Autorreportado] [Paulo Andrade, 12/02/2026](https://www.indiehackers.com/post/got-my-first-subscriber-after-2-months-on-the-app-store-b7027cf9cd). Dos meses desde publicación en App Store hasta el primer suscriptor pago. Sin comprobante del depósito ni valor declarado. El enlace de promoción no valida ventas.

Consulta 14/12/2026. [Comparación y límites de la muestra](../sintesis/que-modelo-elegir.md).
