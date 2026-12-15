# Primer cobro internacional · Ficha de prueba

**[Hipótesis] 14/12/2026.** Copiá una ficha por ruta y moneda. Usá el entorno de prueba para probar software y una venta genuina para medir disponibilidad y giro. No hagas autocompras. Guardá los datos sensibles fuera de Git y enlazá solo referencias internas anonimizadas. [Experimento comercial](plantilla.md) · [conciliación](../decisiones/facturacion-mor.md) · [reglas y plazos](../decisiones/cambios-bcra.md).

## Antes de vender

- [ ] Oferta, versión, precio USD, país del comprador, lugar de primer uso y política de devolución.
- [ ] Entidad que compra y que gira, rol del proveedor, términos aceptados y fecha de vigencia.
- [ ] Aprobación escrita del producto, de sus funciones de IA y de la modalidad persona humana argentina.
- [ ] Banco, moneda, mínimo, reserva, recargos, calendario, titular y ejemplo de comprobante por transferencia.
- [ ] Contador y banco identifican tratamiento, importe, fechas, documentos y alternativa si el comprobante es insuficiente.

## Eventos

| Evento | Fecha y hora con zona | Importe y moneda | Evidencia o identificador |
|---|---|---|---|
| Precio ofrecido por primera vez | | | |
| Pago del usuario | | | |
| Prestación o período devengado | | | |
| Comprobante local, CAE y TC | | | |
| Saldo pendiente o bloqueado | | | |
| Saldo exigible o disponible | | | |
| Percepción o acreditación que toma Comex y fundamento | | | |
| Vencimiento confirmado por banco | | | |
| Solicitud y emisión del retiro | | | |
| Llegada al banco y acreditación final | | | |
| Boleto del servicio y A22 o certificación aplicable | | | |
| Ajuste, devolución, NC/ND | | | |

## Conciliación

**[Cálculo propio] 14/12/2026.** Control del dinero, no fórmula para la base fiscal. Por deudor, período y moneda, empezar por el saldo inicial, sumar ventas atribuibles, descontar impuestos al comprador, reembolsos, descuentos, comisiones y retenciones que aún no estén descontados. Sumar reservas liberadas y restar nuevas reservas. Restar retiros y conciliar saldo final. Para el banco, restar del giro solo los gastos externos efectivamente documentados y conciliar la conversión. Marcar los cargos ya incluidos en la autofactura para no duplicarlos. [Ejemplo de Paddle](../decisiones/facturacion-mor.md).

- [ ] Registrar base documentada en pesos y acumulado móvil, justificación de cada diferencia y saldos a cobrar.
- [ ] Registrar costo por venta, costo de retiro, costo unitario de uso, margen previo a impuestos y horas.
- [ ] Medir días desde oferta a primera venta y desde venta a disponibilidad y acreditación. Si todavía no hubo venta, escribir «sin venta al día X».
- [ ] Decidir si seguir, corregir el circuito o suspenderlo. No escalar si el banco no identifica el origen o si el corte impide cumplir plazos.

## Texto de consulta al proveedor

**[Hipótesis] 14/12/2026.** Adaptar al producto real. [Chequeos](../decisiones/proveedores-y-costos.md).

> I am an individual software developer and tax resident of Argentina. My product is [description], including [actual AI features]. Do you approve this use case for an individual based in Argentina? Who is my legal counterparty for US and non-US sales, and what entity will appear as the sender of my payout? Can you send USD by SWIFT to a USD account in my name at an Argentine bank? If settlement is in ARS, which payment processor and bank handle the FX transaction, and can they provide an individual settlement certificate identifying my Argentine tax ID and amount? Please confirm the minimum, holding period, fees, reserve policy, the point at which my balance becomes legally payable and how I can comply with mandatory Argentine electronic export invoicing alongside your self-billing process. Could you share a redacted settlement statement?

[Preguntas para el contador](../argentina/impuestos-y-normativa.md#4-para-confirmar-con-el-contador-lista-para-llevar) · [consulta al banco](../decisiones/cambios-bcra.md).
