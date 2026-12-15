# r/devsarg (Reddit) — señal: ALTA para "cómo cobro", MEDIA para impuestos
Consultado 14/12/2026 con scraper (old.reddit, trae comentarios).

## Qué se aprendió
- **Pregunta recurrente (casi semanal)**: "¿Stripe desde Argentina?" Respuesta consensuada: **no se puede abrir directo**; opciones citadas: LLC+Atlas, MoR (Polar, Paddle, Lemon Squeezy), PayPal, Gumroad, Rebill/dLocal (entidad AR), Stripe Brasil con CPF (zona gris). [Autorreportado] https://www.reddit.com/r/devsarg/comments/1tbxkr3/estoy_por_lanzar_un_saas_con_clientes/ (13/05/2026, 29 comentarios); https://www.reddit.com/r/devsarg/comments/1plwfmm/que_est%C3%A1n_usando_hoy_para_cobrar_suscripciones/ (13/12/2025, 37 comentarios).
- **Polar** es lo más recomendado en 2026: "uso Polar con suscripción y funca bien sin LLC" (14/05/2026); "Lemon Squeezy me rechazó (validación pesada), Polar integración casi inmediata, cobrando suscripciones hace ~2 meses, cero problemas" (12/06/2026). [Autorreportado] https://www.reddit.com/r/devsarg/comments/1rff9b0/alternativa_a_stripe_para_mi_saas_enfocado_para/
- **Gumroad**: "para cobrar anduvo todo bien, configurado con mi PayPal; desventaja: comisión 10–20%". [Autorreportado] hilo 13/12/2025. Oficial: 10%+50¢ (ver cobrar-desde-argentina.md).
- **Mercado Pago** para suscripciones: "no lo recomiendan porque la API falla" (OP, 13/12/2025). Calidad de API de dLocal "deja mucho que desear vs Stripe" (26/02/2026).
- **Google Play**: "Google te paga a una cuenta bancaria a tu nombre; Santander anda muy bien; cualquier cosa menos Banco de Córdoba"; Belo/DolarApp/etc. como cuentas USD; no hace falta monotributo "si querés declarar o no" (el que dice eso no está dando consejo fiscal válido). [Autorreportado] https://www.reddit.com/r/devsarg/comments/1onlg5j/ (03/11/2025), https://www.reddit.com/r/devsarg/comments/1ozltqo/ (17/11/2025).
- **Payoneer → pesos**: P2P Binance, Bitso, Nexo, Wallbit, Santander/Supervielle con Factura E; costos 2025: Payoneer 2% por retiro + ~USD 15 fee en un pago de USD 316 + Santander ~$1.500. [Autorreportado] https://www.reddit.com/r/devsarg/comments/1mp66cu/ (13/08/2025).

## Tácticas/números
- (Del hilo r/empleos_AR 12/01/2025) Santander cobraba USD 25+IVA fijo por la operatoria Factura E; en 2026 se reportan otros valores (ver devsfinanzas).
- DolarApp vs Takenos: 1.308 vs 1.254 (13/08/2025) → spreads de ~4%; cambian a diario. [Autorreportado]
- "Stripe procesa el pago en el exterior, le cobra al cliente impuestos como en dólares" (13/08/2025).

## Señal y sesgos
- Hay **autopromoción**: empleado de Lannis (24/11/2025, hilo Google Play), fundador de Commet (09/03/2026), vendedores de LLC con "eligibility check" (13/05/2026), usuario de IncorpifyUs (09/07/2026). Tomarlos como [Hipótesis comercial].
- Moderación activa contra preguntas repetidas ("¿usaste el buscador?").

## Contradicciones con fuentes oficiales
- [Hecho-oficial] 14/12/2026. Para cobrar servicios sin liquidar hacen falta plazo, titularidad local en divisas y neutralidad fiscal, según [BCRA 2.2](https://www.bcra.gob.ar/archivos/Pdfs/Texord/t-excbio.pdf#page=8). [Hipótesis] Separá la inscripción fiscal de la modalidad de ingreso. [Régimen](../decisiones/normativa-argentina.md).
- "Stripe Brasil con CPF desbloquea" — no hay doc oficial que lo avale; Stripe exige negocio radicado en el país (ver stripe.com/global).
