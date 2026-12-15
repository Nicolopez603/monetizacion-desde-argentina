# r/devsfinanzas (Reddit) — señal: ALTA para plata real de devs AR 2026
Scrapeado 14/12/2026. Hilos principales abajo.

## Qué se aprendió
- **Costos reales Payoneer vs Wise vs Wallbit/Santander (abril 2026)**: Payoneer 1% recibir + 2% retirar + ~USD 35 intermediario (~USD 140 sobre USD 3.500 con monotributo); alternativa Wise → Wallbit (1% por SWIFT a Santander) → Santander; otro dice Wise → Santander directo ~USD 24 por montos >2.000. [Autorreportado] https://www.reddit.com/r/devsfinanzas/comments/1se2yu7/wise_vs_payoneer_camino_legal/ (06/04/2026).
- **Procedimiento Wallbit→Santander**: SWIFT desde Wallbit; en homebanking sección "Cobros del exterior" subís Factura E + capturas del ingreso y egreso; todo dentro de 20 días; "Santander no cobra por recibir SWIFT de exportación"; otro contradice: "Galicia me cobra ~USD 40 de SWIFT" → comisión del corresponsal ≠ del banco local. [Autorreportado] https://www.reddit.com/r/devsfinanzas/comments/1snnmh2/freelancers_arg_mejor_forma_de_cobrar_usd_montos/ (17/04/2026).
- **Mitos de LLC**: pass-through = tus ganancias son tuyas; 5472 multa USD 25.000; CPA US USD 500–1.000/año; multimiembro cuesta 1.500–2.000; Mercury "purgó" cuentas no-residentes. [Autorreportado] https://www.reddit.com/r/devsfinanzas/comments/1sdxsoe/hay_muchos_mitos_con_las_llc_y_costos_ocultos/ (06/04/2026, 42 puntos, 45 comentarios). Otro: LLC cuesta ~USD 700/año y "no suma si tenés 1–2 clientes" (07/03/2026) https://www.reddit.com/r/devsfinanzas/comments/1rn9p3z/
- **Plataformas** (02/10/2025): Wise (de Wise a Wise sin comisión; piden documentación estricta), Payoneer + Nexo/Binance P2P, Deel → offramp → Binance USDC en Polygon, DolarApp USD 3 por depósito (0 si USDC Polygon). https://www.reddit.com/r/devsfinanzas/comments/1nvq0pt/

## Señal / sesgo
- Mucho "tip" fiscalmente discutible (facturar a consumidor final para "cazar" depósitos, trucos de topes de factura). Tomar solo lo operativo; lo fiscal → contador.
- Hay un meme interno: "contadores trolls / pro-LLC trolls" — hay gente defendiendo evasión y gente defendiendo RI; el consenso del hilo "LLC 40%" es: **si sos residente, declarás; la LLC no te lo evita**.

## Contradicciones con lo oficial
- "El decreto dice que SWIFT cuesta $0" → la regla (A 8330/A 8481) prohíbe comisión del **banco local** por acreditar, no los cargos de bancos del exterior documentados.
- "Factura C a consumidor final hasta $10M sin identificar" (13/08/2025 en devsarg) → es una práctica para justificar depósitos de pesos, no es exportación; un contador en r/merval (25/02/2025) la califica de comprobante apócrifo si no refleja la operación real.

## Corrección de los costos de LLC · 14/12/2026

Las dos fuentes son comentarios públicos releídos el 14/12/2026. Sin documentación contable, residencia acreditada ni presupuesto a nombre del lector.

| Fecha, intervención y fuente | Hallazgo y alerta |
|---|---|
| 07/03/2026 · comentario de u/NaGueR en [Tengo una LLC en EEUU y vivo en Argentina](https://old.reddit.com/r/devsfinanzas/comments/1rn9p3z/tengo_una_llc_en_eeuu_y_vivo_en_argentina/) | [Autorreportado] Estima alrededor de USD 700 anuales y duda de su conveniencia para un solo cliente de servicios. Se trata de una estimación sin desglose. No pude reproducir en este hilo la cifra de USD 300 como costo total de Nuevo México. |
| 06/04/2026 · comentario de u/Mundane_Custard_6668 en [Hay muchos mitos con las LLC y costos ocultos](https://old.reddit.com/r/devsfinanzas/comments/1sdxsoe/hay_muchos_mitos_con_las_llc_y_costos_ocultos/) | [Autorreportado] Dice llevar tres años con una LLC de un miembro en Nuevo México. Informa USD 125 al renovar el agente y USD 300 por la presentación anual de formularios. Es un comentarista distinto del autor que plantea los mitos. No acredita que ese importe sea tarifa estatal ni que incluya toda la asesoría. |
| 14/12/2026 · [mismo comentario sobre Nuevo México](https://old.reddit.com/r/devsfinanzas/comments/1sdxsoe/hay_muchos_mitos_con_las_llc_y_costos_ocultos/) | [Cálculo propio] USD 125 + 300 = **USD 425** para esos dos rubros. No sumé los cargos de una cuenta adicional que usó como respaldo. Quedan afuera el asesoramiento argentino y cualquier otra obligación aplicable. |

[Hipótesis] 14/12/2026 · Pedí presupuestos con los mismos rubros y validá el calendario en la [guía de LLC](../decisiones/llc-argentina-eeuu.md). El relato de cierres de cuentas no permite estimar una tasa de rechazo. Confirmalo con un contador y llevá [estas preguntas](../argentina/impuestos-y-normativa.md#4-para-confirmar-con-el-contador-lista-para-llevar).

## Steam y las respuestas sobre cuentas de cobro

- **[Autorreportado] [28/10/2026](https://www.reddit.com/r/devsfinanzas/comments/1xi001v/).** Un desarrollador argentino indica haber pagado la tarifa y completado la entrevista fiscal. Todavía está eligiendo el banco. En los comentarios aparecen cuentas para recibir por ACH y dudas sobre comisiones. Que una persona haya recibido dinero del exterior por ese medio no prueba que lo haya enviado Valve.
- **[Hecho-oficial] 14/12/2026.** [Steamworks, preguntas de pagos](https://partner.steamgames.com/doc/finance/payments_salesreporting/faq). Valve paga mediante ACH dentro de EE. UU. y SWIFT en dólares fuera del país. La cuenta debe figurar directamente a nombre del titular. Se excluyen cuentas que requieren instrucciones adicionales para acreditar a un beneficiario final, marcadas FFB o FFC. Valve permite aportar al banco el Steam Distribution Agreement aceptado al registrarse.
- **[Hipótesis] 14/12/2026.** Verificar el nombre legal del titular, la entidad y la necesidad de instrucciones adicionales antes de asociar una cuenta virtual. Si hay devolución, [Valve](https://partner.steamgames.com/doc/finance/payments_salesreporting/faq) espera al siguiente lote mensual tras la corrección. Tampoco un plazo de tienda resuelve la naturaleza fiscal de la renta. Ver [r/Argaming](r-argaming.md) y confirmar con un contador mediante [estas preguntas](../argentina/impuestos-y-normativa.md#4-para-confirmar-con-el-contador-lista-para-llevar).

## Cobros de X en pesos por Stripe

**[Autorreportado] [11 al 17/09/2026 UTC](https://www.reddit.com/r/devsfinanzas/comments/1wdi0pd/).** Frente a la afirmación de que hacía falta una LLC para cobrar cualquier pago de Stripe, arielman87 indicó que Twitter le pagaba por contenido en Brubank en pesos. Estimó 1% de cargo y una cotización cercana al contado con liquidación. Sin fechas de los giros, extracto ni versión del programa. No atribuirle ese costo a las condiciones nuevas de X.

**[Hecho-oficial] 14/12/2026.** [X incluye Argentina y requiere Stripe para pagar a usuarios fuera de EE. UU.](https://help.x.com/en/using-x/original-content-rewards). Este flujo se distingue de abrir una cuenta comercial propia en [Stripe Payments](https://stripe.com/global). Ver [nuevas condiciones de X](x-twitter.md) y [caso de pagos a prestadores por Mercor](r-mercor-ai.md).
