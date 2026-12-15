# Protocolo de validación en 90 días

**[Hipótesis] Fecha de diseño 14/12/2026.** Son cortes de revisión propuestos para experimentar con poco presupuesto. No son tiempos normales ni promesas de lograr una venta. Seleccionar una variante por vez y anotar también los experimentos sin resultados. [Plazos y tasas observadas](datos-de-mercado.md).

## Días 1 a 14 · elegir la transacción

- [ ] Escribir en una línea en inglés quién compra, qué recibe, en qué plazo, precio total, política de cancelación y país de uso.
- [ ] Comparar al menos una oferta alternativa que el comprador use hoy. Registrar moneda, fecha y versión. Separar el precio con impuesto del precio antes de impuestos.
- [ ] Determinar si hay prestación humana, acceso automatizado, licencia, cesión o regalía. Verificar [quién vende y factura](../decisiones/precedentes-fiscales-mor.md) y [qué cambia en destino](../decisiones/impuestos-en-destino.md).
- [ ] Preparar una operación de ejemplo. Confirmar con contador y banco [ordenante, percepciones, documentación y plazos](../decisiones/comex-plataformas.md). Documentar el costo máximo que se acepta perder sin depender del retiro.

## Días 15 a 45 · probar que existe demanda

| Modelo | Experimento mínimo | Señal útil | Señal que obliga a revisar |
|---|---|---|---|
| Servicio B2B | Alcance, muestra y cotización para una tarea delimitada. | Un comprador acepta precio, proceso y fecha de pago. | Hay interés pero compras exige otro tipo de entidad, seguro o derechos. |
| SaaS o API | Demo con límite de uso, precio y mecanismo de baja visible. | Un cliente paga y vuelve a ejecutar la función central. | Solo hay pruebas gratis o cada operación cuesta más que lo cobrado. |
| Descargable | Una versión de muestra con licencia y guía de uso. | Desconocidos lo compran y usan sin asistencia continua. | Cada venta exige adaptación manual o el mercado prohíbe la categoría. |
| Aplicación | Prototipo de una capacidad nativa y prueba en dispositivo real. | Uso repetido, conversión por tienda y país. | Los usuarios podrían resolver lo mismo sin instalar o no completan el alta. |
| Contenido | Serie acotada alrededor de una misma necesidad. Etiquetar enlaces por publicación. | Se suscriben, recomiendan o compran desde el mercado buscado. | Solo crecen vistas desde países o temas ajenos a la oferta. |
| Juegos y recursos | Página con muestra jugable o descargable y precio verificable. | Compra, uso o lista de deseados que luego convierte. | Las rebajas concentran ventas sin margen ni interés posterior. |

**[Hipótesis]** Para captar interesados, elegir [un canal donde ya buscan ese producto](distribucion-en-ingles.md). Registrar visitas calificadas, intentos, rechazos y ventas. Antes de enviar mensajes, revisar [reglas por país](../lanzamiento/venta-responsable.md). Una lista de espera sin precio acredita curiosidad, todavía falta disposición a pagar.

## Días 46 a 90 · comprobar entrega, cobro y repetición

- [ ] Hacer primero una prueba en entorno de ensayo. En la venta genuina, mantener vinculadas autorización de compra, documento del vendedor, liquidación, retención, retiro y constancia bancaria. [Ficha](../experimentos/primer-cobro.md).
- [ ] Distinguir saldo pendiente de disponible. Si hay un vencimiento cambiario anterior al corte, se consulta en ese momento. Nunca esperar al día 90 para regularizarlo.
- [ ] Simular en entorno de prueba una devolución, disputa y cancelación. Verificar próximos cargos, acceso y respaldo fiscal. [Casos](../decisiones/aprobacion-y-retiros.md).
- [ ] Medir margen por operación y por hora. Descontar tiempo de venta, entrega, soporte, infraestructura, devoluciones, retiro, conversión y tributos que correspondan.
- [ ] Si aún no hubo pago, registrar el punto exacto donde se pierde la oportunidad. Si hubo venta sin retiro, resolver elegibilidad y banco antes de aumentar volumen.

## Decidir con un control verificable

**[Hipótesis]** Escalar si hay comprador verificable, resultado entregado, margen y circuito de ingreso documentado. Mantener la venta única cuando no hay uso recurrente. Corregir el medio de cobro si la venta fue rentable pero el saldo quedó inmovilizado. Suspender el canal cuando exige datos falsos, viola políticas o carece de salida documentable. [Qué dato cambiaría la decisión](que-modelo-elegir.md#qué-dato-cambiaría-la-decisión) · [Prueba por canal](../experimentos/plantilla.md).
