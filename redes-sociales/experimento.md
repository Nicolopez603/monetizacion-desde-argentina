# Prueba de 30 días para medir si llegan clientes de EE. UU.

**[Hipótesis] 15/12/2026.** Empezá con el celular habitual, sin comprar conectividad, con un producto y una sola red principal. El objetivo es decidir si repetir una propuesta, una franja horaria o una colaboración. Los plazos, cantidades y ejemplos de abajo son un diseño de prueba de bajo costo. No son frecuencias recomendadas por los algoritmos ni una estimación de éxito. [Por qué separar el alcance de las ventas](casos-argentina.md).

[Comparar dos escenarios en el navegador](https://nicolopez603.github.io/monetizacion-desde-argentina/alcance.html) · [Abrir el archivo sin conexión después de descargar el proyecto](../docs/alcance.html) · [Volver a la guía](README.md)

## Antes de empezar, definí qué cuenta como resultado

**[Hipótesis] 15/12/2026.** Anotá la decisión antes de mirar las cifras. Para un SaaS podés fijar como activación que una cuenta nueva importe su primer archivo. Para una app, que complete la primera tarea. Para una plantilla, que la compre. Para un canal, que una persona pase del corto a la demostración completa. Un seguidor o una instalación no prueban ese uso.

| Etapa | Dato que tomaría | Error que evita |
|---|---|---|
| Descubrimiento | Red, identificador interno de la pieza, formato, ventana y unidad exacta del panel. | Sumar vistas a cuentas únicas o mezclar dos cortes móviles. |
| País | Cantidad o porcentaje de EE. UU. para **esa misma unidad, pieza y ventana**. Si el panel solo muestra seguidores, registrar seguidores aparte. | Multiplicar millones de vistas por un porcentaje de audiencia sin base identificada, como en [X](../foros/x-alcance.md). |
| Interés | Sesiones desde EE. UU. atribuibles al enlace de la campaña y evento de activación definido antes del ensayo. | Tratar una vista de perfil como visita al sitio o un clic como alta. |
| Compra | Compradores nuevos con país de facturación estadounidense y compra no reembolsada dentro de la ventana definida. Excluir pedidos propios, repetidos y anulados. | Suponer que una operación en dólares viene de EE. UU. |
| Economía | Gasto de adquisición, costo del tiempo por separado, margen después de comisiones, entrega y devoluciones. | Llamar ganancia al monto procesado por la plataforma. [Cobros](../decisiones/proveedores-y-costos.md). |

**[Hipótesis]** Mantené separados el país que muestra cada plataforma, el estimado para la sesión web, el de la tienda y el de facturación. Una persona puede viajar, usar otra conexión o comprar para una empresa de otro país. Si la plataforma no dice «Estados Unidos», una cuota residual de «Otros» no permite asignar cero. Si no hay forma de relacionar una compra con una campaña, dejala como «sin atribución».

## Ensayo de contenido antes de tocar el dispositivo

**[Hipótesis] 15/12/2026.** Ejemplo para un producto que ayuda a contratistas a presupuestar trabajos en EE. UU. Elegí un tipo de oficio y hacé toda la demostración con datos de ejemplo.

1. **Días 1–2.** Guardá el estado de recomendaciones, la línea de base disponible y el tipo de cuenta. Comprobá desde un visitante sin sesión que la página abre en inglés, el precio está en USD y la demo funciona en móvil. Si la cuenta es nueva, anotá «sin base». Definí el máximo de tiempo y dinero que vale una prueba.
2. **Días 3–14.** Prepará seis pares de videos originales, uno por día. En cada par usá un problema comparable. A presenta una función genérica en inglés, por ejemplo *Create an estimate on your phone*. B presenta la misma utilidad con una tarea concreta, por ejemplo *How to quote a driveway cleanup before leaving the job*. Conservá duración aproximada, formato, horario, idioma y destino. Alterná el orden A/B y B/A. Usá ejemplos distintos, sin duplicar el archivo.
3. **Días 15–21.** Esperá a que cada pieza tenga siete días completos. Mirá las capturas de las primeras 24 horas y el día 7 sin sumarlas. Compará la mediana por variante y el resultado de cada par. Repetí la cuenta sin la mejor pieza para ver si un solo éxito define la conclusión. Si no hubo desglose territorial, no inventes uno para completar la prueba.
4. **Días 22–23.** Volvé a probar el enfoque más prometedor con otros dos problemas. Si no hubo diferencia clara, repetí una comparación. No estrenes una cuenta ni agregues pauta en esa misma medición.
5. **Días 24–30.** Cerrá los siete días de observación de cada pieza nueva. Revisá costos y compradores. Si la decisión depende de retención, devoluciones o ventas B2B que todavía no maduraron, fijá otro corte y conservá el resultado como preliminar. Si la audiencia fue escasa, el resultado es inconcluso.

**[Hipótesis]** Las publicaciones no se asignan al azar a espectadores equivalentes. El historial del perfil, la competencia, la novedad y la entrega previa se mezclan. Este ensayo ordena decisiones operativas. No prueba causalidad ni permite inferir la tasa de éxito de otros creadores. Repetilo por red sin consolidar métricas heterogéneas.

### Probar otro horario

**[Cálculo propio] 15/12/2026.** En una segunda ronda, agendá según la ciudad del comprador. Ejemplo de conversión con las zonas de la [base IANA](https://www.iana.org/time-zones) y Python `zoneinfo`. Las 18 son un ejemplo, sin evidencia de horario óptimo.

| Publicación en destino | 15/06/2026 en Buenos Aires | 15/12/2026 en Buenos Aires |
|---|---|---|
| 18 h de Nueva York | 19 h | 20 h |
| 18 h de Los Ángeles | 22 h | 23 h |

```python
from datetime import datetime
from zoneinfo import ZoneInfo

for mes in (6, 12):
    for ciudad in ("New_York", "Los_Angeles"):
        destino = datetime(2026, mes, 15, 18, tzinfo=ZoneInfo("America/" + ciudad))
        print(destino, destino.astimezone(ZoneInfo("America/Argentina/Buenos_Aires")))
```

**[Hipótesis]** Conservá fecha, zona y hora real de publicación. Programar para cuando la audiencia está despierta es una variable que podés observar. Cambiar la hora del teléfono mientras publicás en el mismo instante no prueba esa hipótesis. [TikTok](tiktok/algoritmo-y-dispositivo.md) · [YouTube](youtube-shorts.md).

**[Hipótesis] 15/12/2026.** Elegí cómo verificar la compra según el destino de la pieza. [Atribución en web](atribucion-web.md) · [Pruebas de tiendas](atribucion-apps.md) · [Margen por cohorte](../experimentos/margen-por-campania.md).

## Cómo conectar una pieza con el producto

- **[Hecho-oficial] 15/12/2026.** [Google Analytics](https://support.google.com/analytics/answer/10917952?hl=es) admite etiquetar fuente, medio y campaña. El parámetro `utm_content` distingue las creatividades. [Hipótesis] Ejemplo de consulta para la URL propia, `?utm_source=instagram&utm_medium=organic_social&utm_campaign=oficios_us&utm_content=b03`. Comprobá que los redireccionamientos conserven las etiquetas. Si un perfil comparte un único enlace permanente, atribuí al perfil o al período. Sin enlace o código específico no se conoce el Reel de origen.
- **[Hecho-oficial] 15/12/2026.** [App Store Connect](https://developer.apple.com/help/app-store-connect-analytics/acquisition/campaign-links/) considera la primera descarga dentro de las 24 h del enlace. Para ver una campaña indica un mínimo de 24 h y cinco usuarios distintos con primera descarga. Si hubo varios enlaces de campaña en la ventana, prevalece el más reciente para ventas posteriores. Un enlace con `/us/` puede redirigir a otra tienda local. [Hipótesis] Si el volumen es bajo, agrupá piezas por variante para que el informe sea legible y documentá la pérdida de precisión.
- **[Hecho-oficial] 15/12/2026.** [Google Play Console](https://support.google.com/googleplay/android-developer/answer/9859173?hl=en) permite analizar la conversión de ficha por país, idioma y parámetros UTM. El país es el de registro de la cuenta Google. Desde junio de 2026, los indicadores principales de la ficha cuentan clics únicos. Para instalaciones completadas, consultá [Estadísticas y exportaciones](atribucion-apps.md). Para fuente UTM filtrá por anuncios y referencias. Los datos escasos pueden agruparse en «Otros».
- **[Hipótesis] 15/12/2026.** En servicios B2B, llevá una cuenta privada de consultas calificadas, reuniones realizadas y contratos cobrados. Si la única atribución es que un comprador dijo «te conocí por YouTube», marcala como declarada. No la sumes dos veces si también hay enlace. Evitá cargar correos, identificadores de clientes o tokens en URLs, planillas públicas y prompts.

## Cuando menos porcentaje significa más exposición

**[Cálculo propio] 15/12/2026.** Ejemplo hipotético, misma plataforma, unidad y ventana. Se supone que el porcentaje es de vistas y que el gasto corresponde íntegramente a buscar compradores de EE. UU. Las sesiones y compras se ingresan por separado. Ningún valor es un resultado típico.

| Métrica | Variante A | Variante B |
|---|---:|---:|
| Vistas totales | 10.000 | 40.000 |
| EE. UU. como porcentaje de las vistas | 40% | 15% |
| Vistas estadounidenses estimadas | 4.000 | 6.000 |
| Sesiones identificadas en EE. UU. | 120 | 150 |
| Compradores nuevos netos de EE. UU. | 6 | 3 |
| Gasto de captación en USD | 90 | 120 |
| Costo de adquisición por comprador en USD | 15 | 40 |

**[Cálculo propio]** Estimación territorial = vistas × porcentaje ÷ 100. B consigue 2.000 vistas adicionales en EE. UU. aunque pierde 25 puntos de participación. Costo por comprador = gasto ÷ nuevos compradores netos. A cuesta USD 25 menos por comprador. Cero compras deja el costo por comprador sin definir. Si la campaña fue global y no podés separar gastos, el cociente gasto total ÷ compradores de EE. UU. carga todo el gasto a ese segmento. No lo compares con un costo estrictamente local.

**[Hipótesis]** Si la contribución por comprador fuera similar y positiva, probaría de nuevo A por su menor costo de adquisición. En la [continuación del ejemplo](../experimentos/margen-por-campania.md), B deja más margen total porque cambian el importe y los costos por comprador. Si el objetivo es exposición, volvería a probar B. Para decidir cuánto pagar, compará el costo por comprador con el margen disponible en un horizonte explícito. Si una sola venta cambia el orden, buscá más observaciones antes de comprometer presupuesto.

## Plantilla privada

**[Hipótesis] 15/12/2026.** Usá una fila por pieza y corte. Conservá aparte los totales de cuenta cuando el panel no permita desagregar. Las celdas vacías significan desconocido. No publiques el archivo completado.

```csv
campania,pieza,red,origen_organico_pago_colaboracion,fecha_hora_zona,edad_horas,unidad,total,pct_eeuu_misma_base,ventana_geo,sesiones_us,activaciones_us,compradores_nuevos_netos_us,gasto_usd,horas_trabajo,atribucion,limitaciones
```

**[Hipótesis]** Si tenés pocas vistas en todos los países, revisá [elegibilidad y producción](automatizacion-y-riesgos.md). Si hubo alcance en EE. UU. sin sesiones, verificá la ruta del enlace. Con sesiones sin activaciones, probá la primera tarea del producto. Con activaciones sin compras, revisá precio, confianza y [prueba del cobro](../experimentos/primer-cobro.md). Esos problemas requieren pruebas distintas.
