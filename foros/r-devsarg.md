# r/devsarg, r/devsfinanzas y r/merval: cobros y estructura desde Argentina

**Pregunta que responde:** ¿qué hacen en la práctica los devs argentinos para cobrar del exterior y vender software afuera, y qué errores repiten?

*Consultado el 14/12/2026 con el conector Context (scraping de old.reddit.com). Hilos de 2026 salvo aclaración. Todo lo de esta página es **evidencia de campo autorreportada** salvo que diga [Hecho-oficial]. *

## Señal vs. ruido

- **Señal alta** para el circuito de cobro de servicios (factura E, SWIFT, bancos). Es donde está la conversación argentina actual; r/argentina quedó viejo para esto (ver [r-argentina.md](r-argentina.md)).
- **Mucho comentario comercial.** En los hilos aparecen cuentas que venden el servicio que recomiendan: u/AskDeel, u/IncorpifyUs, u/ContadorCarbone, y comentarios que empujan Wallbit, ARQ o lannis.app. **No los cuentes como corroboración independiente.**
- La frase "preguntan lo mismo 2 veces por semana" (u/LeaTex_ok, mayo 2026) resume el estado: no hay una guía consolidada, por eso existe esta base.

## Hilos leídos

| Hilo | Fecha | Qué aporta | Límites |
|---|---|---|---|
| [Cobrar SaaS en Argentina](https://www.reddit.com/r/devsarg/comments/1ttz355/cobrar_saas_en_argentina/) | 01/06/2026 | SaaS chico (~US$100/mes) a un cliente chileno. Respuestas: con ese monto, MoR (ej. Paddle) o ni darse de alta. | 6 comentarios. El consejo de "no darte de alta" es una opinión, no una regla. |
| [GUÍA DEFINITIVA: cobrar USD por SWIFT (monotributo, factura E)](https://www.reddit.com/r/devsarg/comments/1t3o2rx/gu%C3%ADa_definitiva_cobrar_usd_por_swift_en_argentina/) | 04/05/2026 | Guía comunitaria de factura E. Un comentario dice que el contador "anda en 45-50K" por todo el circuito. | Es anterior a la Com. A 8481 (sept. 2026). El honorario es autorreportado y de mayo. |
| [Cómo cobrar un SaaS en Argentina](https://www.reddit.com/r/devsarg/comments/1sfck3z/como_cobrar_un_saas_en_argentina/) | 07/04/2026 | SaaS para clínicas. "Stripe es inviable sin sociedad en USA". "Manejalo a manopla hasta que sea un problema" (el comentario con más votos, 8). | El SaaS es local. Hay un comentario de una cuenta comercial (IncorpifyUs). |
| [Estoy por lanzar un SaaS internacional, quiero Stripe](https://www.reddit.com/r/devsarg/comments/1tbxkr3/estoy_por_lanzar_un_saas_con_clientes/) | 13/05/2026 | Opciones citadas: Polar, Lemon Squeezy, Rebill, PayPal, Stripe Atlas. **Alertas:** uno dice usar "Stripe Brazil con CPF" y otro probó una VPN y lo detectaron. | Las rutas de CPF y VPN implican declarar una residencia que no es la tuya. Ver alertas. |
| [Duda: girar desde LLC hacia Argentina](https://www.reddit.com/r/devsfinanzas/comments/1w03wad/duda_girar_desde_llc_hacia_argentina/) | 27/08/2026 | Monotributista categoría H con factura E quiere una LLC para Stripe. Las respuestas dicen que la LLC no factura E y que los fondos salen como distribución de utilidades. | La respuesta más detallada es de una cuenta comercial (AskDeel). Hay un comentario que sugiere "sacar todo en negro". Validá todo con un contador. |
| [Tengo una LLC en EEUU y vivo en Argentina… ¿todos pagan 40%?](https://www.reddit.com/r/devsfinanzas/comments/1rn9p3z/tengo_una_llc_en_eeuu_y_vivo_en_argentina/) | 07/03/2026 | 84 comentarios. Consenso: si sos residente fiscal, la LLC se declara. Muchos dicen que "los contadores no saben". | Abundan relatos de evasión. No es evidencia de lo que corresponde. |
| [Cómo cobrar desde el exterior](https://www.reddit.com/r/merval/comments/1sezzn2/como_cobrar_desde_el_exterior/) | 07/04/2026 | Payoneer contra SWIFT directo al banco. Comisiones dispares. Un usuario afirma que "por decreto el banco te tiene que cobrar $0 para recibir la SWIFT por exportación". | Esa afirmación hoy tiene base en la Com. A 8481 del BCRA (ver abajo). Varios comentarios promocionan Wallbit. |
| [Cobro por Deel hacia Argentina](https://old.reddit.com/r/merval/comments/1vskab9/cobro_por_deel_hacia_argentina/) | 19/08/2026 | Circuito Deel → Wise → SWIFT al banco (~US$15). BBVA: "comisión mínima ~US$145" según un mail del banco. Otro usuario dice que Santander cobró menos de US$10. La factura E suma a la categoría del monotributo. | Las comisiones son autorreportadas y anteriores a la A 8481. |

## Patrones (autorreportados, se repiten en varios autores)

1. **Stripe directo no está disponible para residentes argentinos.** Las salidas que se mencionan son una LLC en EE. UU., un merchant of record (Polar, Paddle, Lemon Squeezy) o PayPal. Coincide con la [lista oficial de Stripe](https://stripe.com/global), donde Argentina no figura.
2. **Para servicios, el circuito "limpio" más citado** es factura E + transferencia SWIFT a una cuenta propia en dólares en un banco argentino. Santander aparece como el banco más barato y BBVA como caro, pero son relatos sueltos.
3. **Primero facturar, después estructurar.** Varios recomiendan no armar una LLC antes de tener ingresos. Lo mismo aparece en [r/digitalnomad](r-digitalnomad.md).
4. **Confusión LLC vs. monotributo.** La duda de cómo se declara una LLC (Bienes Personales sobre la participación y Ganancias sobre lo que se distribuye) aparece una y otra vez sin una respuesta firme.

## Alertas

- **"Stripe Brazil con CPF" o VPN:** abrir Stripe declarando una residencia o un país de operación que no es el tuyo te expone a que te cierren la cuenta con fondos retenidos y a problemas legales. No está en esta base como opción.
- **Recomendar operar "en negro" (cueva, P2P sin factura)** aparece seguido. No es una estrategia sostenible si querés escalar o mostrar ingresos. Además, ARCA cruza movimientos ([Estudio Bertora Brown](https://estudiobertorabrown.com.ar/blog/cobrar-del-exterior-monotributista-2026/), fuente secundaria).
- [Hecho-oficial] 18/09/2025, revisado 14/12/2026. La [A 8330](https://www.bcra.gob.ar/archivos/Pdfs/comytexord/A8330.pdf) ya prohibía la comisión de acreditación comprendida. Puede haber cargos externos documentados al costo. [Historia y vigencia](../decisiones/cambios-bcra.md).

## Qué aplicar

- Base para [cobros](../cobros/como-cobrar-desde-argentina.md) y [normativa](../argentina/impuestos-y-normativa.md).
- [Hipótesis] 14/12/2026. Revisar por separado comisiones del proveedor, corresponsales y acreditación local antes de comparar experiencias. [Casos bancarios](youtube-comentarios.md).
