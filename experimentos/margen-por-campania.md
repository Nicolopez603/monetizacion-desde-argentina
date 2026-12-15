# Cuánto deja cada campaña después de captar compradores

**[Hipótesis] 15/12/2026.** El costo por comprador sirve para comparar dos opciones si los clientes dejan un margen parecido en el mismo plazo. Si los planes, las renovaciones o los costos cambian, conviene calcular por separado lo que deja cada grupo.

[Comparador sin conexión](../docs/alcance.html) · [Prueba de 30 días](../redes-sociales/experimento.md) · [Conciliar pedidos](../redes-sociales/atribucion-web.md). Para abrir desde GitHub, descargá el HTML con **Download raw file** y abrilo localmente. El botón **Vaciar** borra los ejemplos. No compartas el CSV con datos reales.

## Qué cargar

**[Hipótesis]** Tomá dos grupos de compradores nuevos con país de facturación de EE. UU. y el mismo tiempo transcurrido desde su primer pago. Por ejemplo, para cubrir los primeros 30 días de cada cliente, esperá a que también el último los haya cumplido. Si faltan devoluciones por resolver o el seguimiento es más corto, marcá la comparación como preliminar.

| Campo | Cómo calcular el total del grupo en USD |
|---|---|
| Ventas sin impuestos | Sumá lo cobrado por pedidos únicos después de descuentos y antes de restar comisiones, devoluciones y costos. Separá los impuestos indirectos que no son venta propia. Incluí renovaciones del mismo grupo dentro del plazo. |
| Devoluciones y disputas perdidas | Restá el principal efectivamente revertido de esas mismas ventas, sin impuestos ni doble deducción. Un caso pendiente se prueba como escenario de riesgo aparte. |
| Comisiones netas | Incluí las del proveedor, los cargos por disputas y los costos de procesamiento menos reintegros efectivos. Si ya partís del saldo neto, reconstruí el bruto antes de usar el modelo. [Qué devuelve cada proveedor](../decisiones/renovaciones-y-reembolsos.md). |
| Entrega y uso | Sumá los costos que varían al servir a ese grupo. Por ejemplo minutos de audio, uso de modelos, soporte facturado o almacenamiento. Incluí consumos de compradores que después pidieron devolución. |
| Captación | Sumá pauta, pago al creador, producción y gastos comerciales atribuibles a esa campaña. Para un único contrato repartido entre varias, documentá el reparto. Contá el tiempo de manera consistente. |
| Compradores nuevos netos | Contá personas o empresas únicas adquiridas en el período que conserven un importe positivo. Una segunda compra no suma un comprador nuevo. Los reembolsados por completo salen del denominador, pero sus costos quedan. |

**[Hipótesis]** Cero significa que se midió y fue cero. Dejá un campo vacío si se desconoce. Si falta país y solo hay totales globales, llevá esa comparación por separado. Si existe una campaña exclusivamente estadounidense sin desglose del gasto, indicá que se cargó todo el costo a los clientes de EE. UU. Evitá compararla con gastos prorrateados sin advertirlo.

## La opción con compradores más baratos puede dejar menos

**[Cálculo propio] 15/12/2026.** Ejemplo ficticio precargado en el simulador, continuación del [ensayo de alcance](../redes-sociales/experimento.md). Supone clientes con distinto gasto medio, una ventana idéntica y costos de captación distintos.

| Métrica | Campaña A | Campaña B |
|---|---:|---:|
| Vistas de EE. UU. estimadas | 4.000 | 6.000 |
| Compradores nuevos netos | 6 | 3 |
| Captación en USD | 90 | 120 |
| Costo por comprador en USD | 15 | 40 |
| Ventas del grupo en USD | 180 | 300 |
| Devoluciones y disputas perdidas en USD | 20 | 15 |
| Comisiones netas en USD | 12 | 18 |
| Entrega y uso en USD | 28 | 47 |
| Contribución antes de captación en USD | 120 | 220 |
| Contribución previa por comprador en USD | 20 | 73,33 |
| **Contribución después de captación en USD** | **30** | **100** |

**[Cálculo propio]** A deja 180 − 20 − 12 − 28 − 90 = 30. B deja 300 − 15 − 18 − 47 − 120 = 100. B cuesta USD 25 más por comprador y deja USD 70 más en total. Todavía faltan costos fijos, impuestos propios, financiación, diferencias de cambio y retiro. El simulador opera en centavos y redondea por comprador al final. Para dividir usa el número de compradores nuevos netos. Con cero compradores, el costo por comprador queda sin definir y la pérdida total se puede calcular si se conocen los importes.

### Prueba de sensibilidad

**[Cálculo propio]** Si B sufriera una reversión adicional de USD 70 con todos los demás importes fijos, ambas dejarían USD 30. Si fuera de USD 80, B dejaría USD 20. En una devolución real hay que recalcular las comisiones, los cargos y los compradores que quedaron con saldo positivo. [Ciclo de cobro](../decisiones/renovaciones-y-reembolsos.md).

**[Hipótesis]** Antes de duplicar presupuesto, repetí el ensayo y calculá el resultado sin el cliente que más aportó, manteniendo la inversión en captación. Si cambia el orden, explicá cuánto depende la decisión de una sola compra. Para una suscripción anual, separá lo ya cobrado del costo de prestar el resto del año. No proyectes futuras renovaciones como dinero disponible. Si importa el flujo de caja, cerrá también la [conciliación bancaria](primer-cobro.md).
