# Medir distribución estadounidense desde Argentina

**Corte del 15/12/2026.** Esta página contiene una prueba de escritorio ya hecha y un protocolo de publicación que requiere una cuenta real. No se publicaron videos ni se cambió ningún teléfono para esta auditoría.

## Una prueba pública que se puede repetir ahora

**[Cálculo propio] 15/12/2026.** Pregunta concreta para una app de [empresa con sede argentina](../foros/resenas-shopify-ar.md) que recibe algunas reseñas en inglés. ¿Cuántas de esas reseñas muestran una tienda estadounidense? Abrimos la [lista pública de TITANPush](https://apps.shopify.com/titanpush/reviews), leímos cada texto y copiamos solo fecha, idioma y país. [Registro por fila y criterios de exclusión](../foros/resenas-shopify-ar.md). En la copia consultada hay ocho opiniones, siete anteriores a 2025 y *posiblemente desactualizadas*.

| Clasificación | Tienda de EE. UU. | Otra tienda | Total |
|---|---:|---:|---:|
| Reseña en inglés | 1 | 2 | 3 |
| Reseña en español | 0 | 5 | 5 |
| Total | 1 | 7 | 8 |

[Cálculo propio] 15/12/2026 · Para comprobar el recuento desde la raíz del repositorio con Python 3, usá el archivo auditado. El código no vuelve a consultar la web.

```python
from pathlib import Path
from collections import Counter
import re

fuente = Path("foros/resenas-shopify-ar.md").read_text(encoding="utf-8")
filas = re.findall(r"^\| (\d{2}/\d{2}/\d{4}) \| ([^|]+?) \| ([^|]+?) \|$", fuente, re.M)
tabla = Counter((idioma, pais == "Estados Unidos") for fecha, pais, idioma in filas)
assert tabla == {("Inglés", True): 1, ("Inglés", False): 2, ("Español", False): 5}
recientes = [f for f in filas if int(f[0][-4:]) >= 2025]
assert len(recientes) == 1
print(len(filas), sum(p == "Estados Unidos" for _, p, _ in filas),
      sum(i == "Inglés" for _, _, i in filas))
```

**[Cálculo propio]** Resultado del corte del 15/12/2026, en orden de salida, 8 reseñas, 1 tienda de EE. UU. y 3 textos en inglés. Al clasificar por idioma se contarían dos tiendas argentinas como estadounidenses. La única tienda que figura en EE. UU. dejó su opinión en 2021. No se conoce su plan, el precio efectivamente pagado, la adquisición ni dónde estaba quien escribió. La selección de esta app fue intencional. No se puede trasladar la diferencia a TikTok o a otra aplicación.

## Antes y después de un cambio editorial

[Hipótesis] 15/12/2026 · Este diseño alternativo de la [prueba de 30 días](../redes-sociales/experimento.md) sirve para preguntar si **nombrar el trabajo específico de un comprador estadounidense** cambia el resultado de un video. Elegí uno de los dos calendarios. Usá tu cuenta y el celular habitual en Argentina. Conservá hora automática, región real, conectividad y equipo. El único cambio planificado es la frase inicial de una de dos series comparables, ambas en inglés.

1. **Días 1–2**. Definí dos series similares, por ejemplo presupuestar pintura exterior y presupuestar pintura interior. Sorteá cuál recibirá el cambio y anotá el resultado antes de publicar. Fijá costo máximo de tiempo, un resultado mínimo que cambiaría la decisión y la ventana de devolución. Anotá si hay seguidores previos, pauta, elegibilidad limitada o publicaciones virales recientes. Comprobá con tráfico propio de prueba que los enlaces identifican las series y excluí esos eventos.
2. **Días 3 a 8**. Publicá seis originales con una frase genérica, uno por día a la misma hora argentina. Alterná las dos series. Cada una tendrá tres piezas de referencia. Guardá día de la semana, horario efectivo en la zona estadounidense elegida, duración, precio mostrado y llamada a la acción.
3. **Días 9 a 16**. Dejá madurar cada pieza siete días. Registrá las cifras a 24 y 168 horas en filas distintas. Evitá anuncios, republicaciones y cambios de precio durante la comparación. Si hay una promoción externa, marcá la pieza afectada.
4. **Días 17 a 22**. Repetí los seis turnos exactamente 14 días después, con casos originales equivalentes. Solo la serie elegida pasa de *Create a painting estimate* a una frase localizada, por ejemplo *Quote a 1,500 sq ft exterior paint job*. La serie de control conserva la apertura genérica. Mantené formato, audio, enlace de destino, segmento y oferta. El contenido concreto de cada ejemplo siempre introduce alguna variación.
5. **Días 23 a 30**. Cerrá las mediciones de siete días. Esperá el vencimiento de devoluciones y la acreditación antes de afirmar un resultado financiero. Si se cruzó un feriado, una modificación de horario estacional o una campaña, informalo y repetí en semanas comparables.

## Cómo analizarlo sin mezclar unidades

[Hipótesis] 15/12/2026 · Antes de mirar el resultado, elegí **una** métrica principal por pieza a siete días. Si el panel ofrece vistas de EE. UU. por video usá ese conteo. Si solo muestra países de seguidores, podés elegir sesiones de EE. UU. con enlace distinguible por pieza. En ese caso la pregunta se limita al tráfico al sitio. Si un mismo enlace en la biografía recibe tráfico de videos viejos y nuevos sin poder distinguirlos, dejá la comparación por pieza como inconclusa. [Atribución web](../redes-sociales/atribucion-web.md) · [Atribución en apps](../redes-sociales/atribucion-apps.md).

[Cálculo propio] 15/12/2026 · Aplicá a las filas de la [plantilla](../redes-sociales/experimento.md) estas cuentas. Compará cada par del mismo día de la semana y conservá los tres cambios por serie.

- Cambio de un par = resultado a 168 horas después del cambio editorial − resultado a 168 horas de la pieza de referencia.
- Diferencia descriptiva = mediana de los tres cambios de la serie intervenida − mediana de los tres cambios del control.
- Participación geográfica por serie y período = suma de vistas de EE. UU. ÷ suma de vistas del mismo conjunto × 100. Solo para vistas con desglose completo y total positivo. Una suma de cuentas alcanzadas por pieza puede contar a una persona varias veces.
- Si el panel muestra un porcentaje redondeado, marcá el conteo calculado como estimado. Si EE. UU. queda dentro de «Otros», usá cero y el total de «Otros» como límites inferior y superior. Un denominador desconocido queda vacío. No rellenes las celdas faltantes con ceros.

[Hipótesis] 15/12/2026 · Repetí el análisis descartando de a un par y registrá si cambia el signo. Mostrá también el resultado sin piezas contaminadas. Si falta un par, si el signo depende de una pieza o si el resultado no supera el mínimo definido, repetí antes de escalar. Las series comparten cuenta y pueden influirse. Con tres pares por serie, el diseño es exploratorio y no identifica un efecto causal. Más vistas sin activaciones justifican revisar el mensaje y el producto antes de aumentar el gasto.

## Si cambió la SIM por un motivo real

[Hecho-oficial] 15/12/2026 · [TikTok explica sus recomendaciones](https://support.tiktok.com/en/using-tiktok/exploring-videos/how-tiktok-recommends-content). Distingue el país de publicación y señales del usuario como idioma, ubicación y zona horaria. Esa lista no aporta una estimación de cuántos espectadores estadounidenses agrega una eSIM. [Análisis por tipo de señal](../redes-sociales/tiktok/algoritmo-y-dispositivo.md).

[Hipótesis] 15/12/2026 · Si ya hubo un cambio legítimo de línea, usá otro período y mantené la propuesta editorial constante. Identificá si realmente cambió el tráfico de datos móviles o si ambas etapas usaron la misma conexión wifi. Registrá en privado únicamente categorías de conexión, país real, cambios de equipo o cuenta, anuncios y fechas. Evitá guardar IP, número de línea, ubicación exacta e identificadores de dispositivo. Compará ventanas de igual edad y mismo día de la semana. Sin una serie independiente comparable que no haya cambiado de línea, llamalo seguimiento descriptivo. No atribuyas los cambios a la SIM si también cambió la conexión, la cuenta o la oferta.

[Hipótesis] 15/12/2026 · El [caso de Instagram con eSIM](../foros/x-alcance.md) mezcla cuenta comprada y proxy, y el [caso con SIM de EE. UU.](../foros/reddit-alcance.md) no distingue formato físico o electrónico. En estos casos no hay base para recomendar reiniciar el teléfono, falsear la hora o comprar una línea. Para decidir por ventas seguí por separado [primer cobro](primer-cobro.md) y [margen por campaña](margen-por-campania.md).
