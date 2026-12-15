# SaaS con IA desde Argentina · cuánto cuesta cumplir lo que vendés

**Corte y consulta de todos los bloques y enlaces al 15/12/2026.** Software vendido en USD a clientes de EE. UU. por un equipo que opera en Argentina. Todos los volúmenes, conversiones e importes de clientes son ficticios. Las tarifas corresponden a APIs, sujetas a cambios. Sin altas, llamadas pagas ni retiros de prueba.

[Hipótesis] **Antes de ofrecer «ilimitado», poné precio a una tarea terminada.** Medí cuánto consume una cuenta típica y cuánto consume el 5 % más intensivo. Si una renovación financia menos de lo que cuesta servirla, vender más agranda la pérdida. [Abrí el simulador de SaaS](../docs/saas.html) localmente o desde el sitio y probá con tus facturas. Ver también [aceptación del producto](aprobacion-y-retiros.md), [precio del checkout y retiro](proveedores-y-costos.md) y [continuidad](continuidad.md).

## 1. Tarifas que se pueden llevar a la planilla

[Hecho-oficial] 15/12/2026. Argentina figura en las listas de [OpenAI](https://help.openai.com/es-419/articles/7947663-chatgpt-and-openai-api-supported-countries-and-territories) y [Google AI Studio y Gemini API](https://aistudio.google.com/docs/available-regions). Son listas de países. La admisión de un producto por el procesador, los límites de la cuenta, el pago de la API y el ingreso de una venta a un banco argentino se verifican por separado.

| Evidencia al 15/12/2026 | Unidad | Valores en USD |
|---|---|---|
| [Hecho-oficial] [OpenAI GPT-6.2 Sol](https://developers.openai.com/api/docs/pricing), Standard, contexto corto | Millón de tokens | Entrada común 2 · lectura 0,10 · escritura de caché a 30 min 2,50 o a 12 h 5 · salida 10 |
| [Hecho-oficial] [Gemini 4 Carbon](https://aistudio.google.com/docs/pricing), Standard pago | Millón de tokens | Entrada 4 · lectura de caché implícita 0,20 · salida, incluido razonamiento, 20 |
| [Hecho-oficial] [GPT-Image-2.6 Sunburst o Flare](https://developers.openai.com/api/docs/pricing), Standard | Millón de tokens, sin caché | Entrada de texto 5 · entrada de imagen 8 · salida de imagen 30 |
| [Hecho-oficial] [GPT-Live 1.1](https://developers.openai.com/api/docs/pricing) | Minuto, medido por segundo | Activo 0,05 · en espera 0,02 · herramientas y modelo de fondo aparte |

[Hecho-oficial] 15/12/2026. [OpenAI, modalidad Ultrafast](https://developers.openai.com/api/docs/pricing). La promoción de GPT-6.2 Astra y Sol finaliza el 28/02 en hora del Pacífico. Desde el 01/03, Ultrafast pasa a seis veces la tarifa Standard. No modifica por sí sola el ejemplo Standard del simulador.

[Hecho-oficial] 15/12/2026. [Google anuncia para el 12/01/2027](https://aistudio.google.com/docs/pricing) escrituras de caché de Gemini 4 a 1,25 veces la entrada base del nivel contratado, con un mínimo predeterminado de 5 minutos de retención y opción de desactivar escrituras. La comparación de diciembre excluye esa tarifa futura. Revalidá los [detalles de caché](https://aistudio.google.com/docs/caching) cuando entre en vigor.

[Cálculo propio] Ejemplo aislado sin usar caché ni herramientas. Con 8.000 tokens de entrada y 1.000 de salida, GPT-6.2 Sol cuesta (8.000 × 2 + 1.000 × 10) / 1.000.000 = **USD 0,026**. Gemini 4 Carbon cuesta **USD 0,052** con esas mismas cantidades. Mantener iguales los tokens permite comparar tarifas. La misma tarea puede producir otra cantidad de tokens, respuestas válidas o reintentos en cada proveedor. Fuentes en la tabla.

### Cómo leer el uso sin duplicarlo

[Hecho-oficial] [OpenAI, caché de prompts](https://developers.openai.com/api/docs/guides/prompt-caching), 15/12/2026. Desde GPT-5.6, el mínimo es un prefijo de 1.024 tokens visibles. Reutilizar texto exige una coincidencia del prefijo. Al procesar el objeto `usage`, consultá `input_tokens_details.cached_tokens` y, cuando esté disponible, `input_tokens_details.cache_write_tokens`. Ambos forman parte de la entrada total. Verificá el esquema de cada modelo y versión.

[Cálculo propio] Para ese esquema, **entrada común = entrada total − lecturas − escrituras**. Con 507.200 tokens de entrada, 204.800 leídos y 102.400 escritos quedan 200.000 comunes. Si la resta da negativa, hay un error de alcance o de columnas. Si falta el desglose, usá una estimación separada y conciliá la factura. No registres como ahorro una lectura que todavía no se confirmó.

[Cálculo propio] Para un millón de tokens de prefijo acumulados en un lote de solicitudes y una repetición completa con aciertos, pagás 2,50 + 0,10 = **USD 2,60** con retención corta en Sol. Dos entradas comunes costarían USD 4. Con retención de 12 h, la misma secuencia suma USD 5,10. Recién con dos lecturas exitosas sale menos que tres entradas comunes (5,20 frente a 6). Supone una escritura, mismo prefijo, nivel y contexto, sin vencimientos intermedios.

[Hipótesis] Dejá instrucciones y ejemplos estables al principio, datos variables al final. Registrá aciertos, gasto y latencia por versión de prompt. Si la tarea admite espera, ensayá procesamiento por lotes. [Hecho-oficial] La [Batch API](https://developers.openai.com/api/docs/guides/batch) de OpenAI publica una ventana de 24 h y un descuento del 50 % para cargas elegibles. Verificá el precio específico del modelo antes de combinar beneficios.

## 2. Tres consumos de una cuenta mensual

[Cálculo propio] 15/12/2026. Estos son los datos iniciales del [simulador](../docs/saas.html). Representan un producto mixto hipotético. Para proyectar uno solo, poné en cero las otras modalidades. Las cantidades efectivas salen de los registros de uso y las facturas. Tarifas de la sección 1.

| Consumo supuesto por cada cuenta paga | Cálculo en USD | Costo |
|---|---|---:|
| Texto, incluyendo reintentos | (200.000 × 2 + 204.800 × 0,10 + 102.400 × 2,50 + 50.000 × 10) / 1.000.000 | 1,17648 |
| Diez imágenes sin imagen de referencia | Cada una usa 100 tokens de texto y 1.000 de salida de imagen. (100 × 5 + 1.000 × 30) / 1.000.000 × 10 | 0,30500 |
| Voz | 8 minutos activos × 0,05 + 2 minutos en espera × 0,02 | 0,44000 |
| **Total directo medido en el ejemplo** | Sin telefonía, almacenamiento, búsquedas, otras herramientas ni cargos de conversión | **1,92148** |

[Hecho-oficial] [Guía de costos de voz](https://developers.openai.com/api/docs/guides/voice-latency-cost?api=live), 15/12/2026. Silenciar el micrófono puede dejar la sesión activa. La espera con tarifa reducida requiere la pausa de inferencia correspondiente. En el arranque WebRTC predeterminado, los 15 segundos de inicialización se acreditan contra la duración de la sesión. Una llamada activa de 90 segundos ya los incluye.

[Hipótesis] **Costo por resultado útil = todo el gasto de la tarea / entregas aceptadas**. Sumá duplicados, moderación facturada, respuestas descartadas, edición de imágenes, transferencia de archivos, telefonía, búsquedas y llamadas a herramientas. Revisá si alguno ya está incluido en los tokens registrados. Para reintentos automáticos de voz, medí cada reconexión. Si no hubo entregas, informá el gasto y las fallas sin dividir por cero.

[Cálculo propio] Diez imágenes producidas a USD 0,0305 cada una y seis aceptadas cuestan **USD 0,05083 por entrega útil**. En voz, 100 sesiones de diez minutos como las del ejemplo suman USD 44 antes de telefonía y herramientas. Un plan de USD 29 ya perdería USD 15 solo contra ese consumo.

## 3. Precio y cuota que sostienen el margen

[Cálculo propio] 15/12/2026. Supuestos por cuenta al mes. Precio sin impuestos de venta P = USD 29. Comisión f = 5 % y fijo b = USD 0,50, ejemplo basado en el [checkout de Paddle](https://developer.paddle.com/migrate/other-platforms/lemon-squeezy/). Otros variables v = USD 1. Reintegros esperados r = 0 %. La comisión se conserva aunque haya devolución. Una renovación exitosa por mes. Si se cobra sobre un total con impuestos, hay varias transacciones o cambia la tarifa, reemplazá la comisión por el costo efectivo conciliado.

- **Margen de contribución unitario** = P × (1 − f − r) − b − v − IA. Base USD 24,12852 (83,20 % sobre P). Con uso triple USD 20,28556 (69,95 %).
- **Tope de IA para un margen objetivo g** = P × (1 − f − r − g) − b − v. Si g = 70 %, queda **USD 5,75**. Un valor negativo implica que ni con IA gratis se cumple el objetivo.
- **Precio mínimo** = (b + v + IA) / (1 − f − r − g), solo con denominador positivo. Con el uso triple y margen del 70 % da USD 29,05776. Si se factura a centavos, redondeá hacia arriba a **USD 29,06**.
- **Cuota máxima teórica** con ese tope, si ofrecés una sola modalidad. USD 5,75 alcanzan para 188 imágenes del ejemplo o 115 minutos activos sin otros cargos. Si reservás primero USD 1,17648 para texto y USD 0,44 para voz, quedan **135 imágenes** enteras. Dejá margen para variación antes de publicar un límite.

[Hipótesis] Elegí la unidad que entiende el comprador. Para texto, un informe con tope de páginas, fuentes y revisiones. Para imagen, una generación con resolución y variantes definidas. Para voz, minutos con duración máxima por sesión. Explicá qué se descuenta ante errores, cuándo se renueva la cuota y cuánto sale ampliar. Pedí aceptación explícita antes de activar excedentes pagos.

## 4. Cómo leer las cohortes y el primer año

[Cálculo propio] 15/12/2026. Otros supuestos del [modelo interactivo](../docs/saas.html). Hay 100 cuentas pagas previas, 12 altas facturadas al inicio de cada mes, bajas del 5 % al cierre, USD 420 mensuales de adquisición y USD 350 fijos. Las cuentas sobrevivientes son valores esperados. Cada cohorte de altas se sigue por separado en el CSV.

| Indicador con horizonte de 12 meses | Fórmula del modelo | Base | IA ×3 |
|---|---|---:|---:|
| CAC en USD | Adquisición mensual / altas pagas | 35 | 35 |
| Cuentas facturadas en mes 12 | Mes 1 = 112. Luego, mes anterior × 0,95 + 12 | 167,19 | 167,19 |
| MRR del mes 12 en USD | Cuentas facturadas × 29 | 4.848,61 | 4.848,61 |
| LTV acotado a 12 meses en USD | Margen unitario × suma de 0,95 elevado a cada exponente de 0 a 11 | 221,81 | 186,48 |
| Mes de recupero del CAC | Primer mes en que margen esperado acumulado por alta cubre 35 | 2 | 2 |
| Cuentas de equilibrio | Redondeo hacia arriba de 770 / margen unitario positivo | 32 | 38 |
| Resultado mes 12 en USD | Cuentas facturadas × margen unitario − 770 | 3.264,13 | 2.621,62 |
| Resultado acumulado en USD | Suma de resultados mensuales sin redondeos intermedios | 31.858,63 | 25.312,84 |

[Cálculo propio] El LTV mide una cohorte que se sigue durante todo el horizonte desde su alta. A la última cohorte se le observa un único mes dentro de la proyección de cartera. El resultado de cartera respeta esa diferencia. Con bajas del 0 %, el LTV del horizonte es margen × meses. Con 100 %, solo cuenta el primer mes. Con cero altas el CAC queda indefinido aunque haya gasto comercial.

[Hipótesis] Usá el modelo para tensionar supuestos. Una campaña con más altas y peor retención puede destruir margen. Corré un CSV por canal o plan y compará la contribución a la misma edad. Distribuí los gastos compartidos una sola vez. Para contratos anuales, impagos, descuentos, expansiones y cobros en distintas monedas, reconstruí un calendario separado de facturación y caja. El MRR del simulador excluye estas variaciones, reservas e impuestos propios. Ver [renovaciones](renovaciones-y-reembolsos.md) y [conciliación](comex-plataformas.md).

## 5. Evitar que una prueba gratis consuma el mes

[Hecho-oficial] 15/12/2026. [OpenAI, límites de gasto por proyecto y clave](https://help.openai.com/en/articles/9186755-managing-projects-in-the-api-platform). Una alerta de presupuesto sola permite continuar las solicitudes. Hay que habilitar el límite efectivo donde esté disponible. La aplicación puede demorarse y dejar excedentes. Los límites de claves y proyectos son independientes.

[Hipótesis] Controles de lanzamiento, incluso con una sola persona operando.

1. Separá pruebas y producción. Autenticá en servidor, reservá presupuesto por cuenta y global antes de encolar y liberá la diferencia al cerrar el trabajo. Con diez tareas simultáneas, acreditar al final sin reservar primero deja diez tareas compitiendo por el mismo saldo.
2. Acotá tokens de entrada y salida, costo de herramientas, duración, adjuntos, concurrencia, pasos y reintentos. Cortá el flujo al llegar al límite y ofrecé completar más tarde o reducir tamaño. Reutilizá una clave de operación para evitar cobros duplicados.
3. Guardá por tarea un identificador opaco, plan, modelo, versión de precio, uso facturado, resultado y costo. Evitá guardar pedidos o archivos sensibles en los registros de costos. Separá demos, altas, cuentas viejas y devoluciones.
4. Medí el percentil 95 y el máximo además del promedio. Conciliá contra la factura del proveedor por día y modelo. Si hay diferencias, revisá zona horaria, escritura de caché, razonamiento, reintentos y herramientas. Frená la prueba si no podés estimar el gasto comprometido.
5. Simulá proveedor caído, una respuesta demasiado larga, doble clic y agotamiento de saldo. Validá que no se cobre dos veces y que nadie reciba un producto inferior sin saberlo. Ver [continuidad](continuidad.md).

[Cálculo propio] **Pruebas gratis**. Un lote de 1.000 demos de USD 0,08 cuesta USD 80. Si hay 20 altas atribuibles, suma USD 4 al CAC de cada una. Si esa partida ya entró en adquisición, no la sumes por segunda vez al costo de IA de clientes pagos. Con cero altas, se perdieron USD 80 y el CAC no se puede estimar.

[Hipótesis] **Decisión.** Publicá una cuota conservadora y revisala tras la primera renovación. La evidencia que más pesa es el costo facturado por tarea aceptada, cruzado con retención y comisiones reales. El error más caro sería confundir margen proyectado con dólares disponibles en Argentina. Si el costo intensivo supera el presupuesto, restringí usos, cambiá precio o rediseñá la tarea. Para importación de servicios, documentación del gasto, tratamiento de IVA y deducibilidad según régimen, confirmalo con un contador. [Lista para llevar](../argentina/impuestos-y-normativa.md#4-para-confirmar-con-el-contador-lista-para-llevar).
