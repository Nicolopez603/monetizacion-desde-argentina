# ASO en EE. UU. desde Argentina

**Corte y consulta de las fuentes, 15/12/2026.** [Hipótesis] Si la app ya aparece ante el público buscado pero recibe pocos clics, probá una captura. Si nadie la encuentra, investigá las palabras de búsqueda y el canal. Si instala y abandona, revisá la primera tarea. Medí cada problema en su propio tramo.

[Hipótesis] Mantené los datos reales del desarrollador argentino. Revisá [alta y cobro en las tiendas](../decisiones/tiendas-moviles.md) y seleccioná el mercado estadounidense donde corresponda. Una ficha en inglés puede llegar a varios países. Para informar un resultado estadounidense exigí un corte territorial. Distinguí tienda, idioma, ubicación del comprador y residencia fiscal. Este capítulo usa documentación pública y una simulación reproducible. No se ejecutó una campaña ni se accedió a consolas privadas.

## Qué muestra cada informe

| Pregunta | App Store | Google Play |
|---|---|---|
| ¿Cómo llegó? | [Hecho-oficial] En [Acquisition → Sources](https://developer.apple.com/help/app-store-connect-analytics/acquisition/acquisition), App Store Search incluye anuncios dentro de los resultados. Browse, Web Referrer y App Referrer son otras fuentes. Una descarga manual repetida reinicia la atribución. | [Hecho-oficial] En [Listing conversion analysis](https://support.google.com/googleplay/android-developer/answer/9859173?hl=en), Search contempla el nombre o marca asociada. Explore también incluye búsquedas de categoría y sugerencias de autocompletado. Las visitas pagas tienen tratamiento separado. |
| ¿Qué consiguió la ficha? | [Hecho-oficial] [Adquisición](https://developer.apple.com/help/app-store-connect-analytics/acquisition/acquisition) define la conversión general con descargas totales sobre impresiones únicas. El total puede incluir descargas repetidas. En la [prueba de ficha](https://developer.apple.com/help/app-store-connect-analytics/acquisition/product-page-optimization), la conversión estimada contempla descargas o pedidos anticipados. | [Hecho-oficial] [Google](https://support.google.com/googleplay/android-developer/answer/9859173?hl=en) informa visitantes que hicieron clic en instalar, abrir o prerregistrarse sobre visitantes de la ficha. Permite segmentar por país, idioma, fuente, ficha y campaña. Consultá la dimensión Search term cuando haya datos. |
| ¿Cuál es el error habitual? | [Hipótesis] Atribuir a búsqueda orgánica todo lo que llegó por Search mientras se compraban anuncios o llamar cliente nuevo a quien descargó de nuevo. | [Hipótesis] Omitir Explore al estudiar consultas genéricas o contar cada clic en instalar como una instalación completada. |

[Hecho-oficial] La misma [ayuda de Google Play](https://support.google.com/googleplay/android-developer/answer/9859173?hl=en) menciona julio de 2026 en la nota inicial y junio de 2026 en la explicación del cambio a clics. La [configuración de experimentos](https://support.google.com/googleplay/android-developer/answer/12053285?hl=en) pide elegir clics únicos, aunque su glosario también usa lenguaje de instalación completada. [Hipótesis] Conservá fecha, nombre y definición de la columna exportada. Separá la serie histórica de adquisiciones de la nueva serie de clics y verificá instalaciones aparte. Evitá fijar una fecha universal de migración con ese texto.

## Una ficha en inglés que se puede poner a prueba

[Hecho-oficial] Apple describe la [relevancia del título, palabras clave y categoría principal](https://developer.apple.com/app-store/discoverability/) y señales de comportamiento como descargas y reseñas. Admite [30 caracteres para el nombre y otros 30 para el subtítulo](https://developer.apple.com/app-store/product-page/). Esa guía dice 100 caracteres para keywords, mientras que la [referencia de App Store Connect](https://developer.apple.com/help/app-store-connect/reference/app-information/platform-version-information) fija 100 bytes, términos de más de dos caracteres y excluye nombres de otras apps o empresas. [Hipótesis] Controlá ambos límites antes de guardar, especialmente con acentos. Apple no publica en esas páginas un peso exacto de cada factor.

[Hecho-oficial] [Google Play](https://support.google.com/googleplay/android-developer/answer/9859152?hl=en) admite 30 caracteres en el nombre, 80 en la descripción breve y 4.000 en la completa. La repetición de palabras clave irrelevantes puede llevar a una suspensión.

[Hipótesis] Tomemos el [control de entregas fotográficas](../sintesis/oportunidades-eeuu.md). En el ejemplo la app acepta dos listas de nombres, funciona localmente y genera un informe de faltantes. Comprobá que esas capacidades existan antes de publicar. El nombre es ilustrativo y requiere comprobar disponibilidad. [Cálculo propio] Conté caracteres y bytes UTF-8 de las cadenas de ejemplo sin las comillas.

| Campo | Texto de prueba | Largo |
|---|---|---|
| Nombre | `SetDelta: Photo Delivery` | 24 |
| Subtítulo de iOS | `Match picks to filenames` | 24 |
| Keywords de iOS | `proofing,gallery,wedding,export,checklist,missing,studio,client,csv` | 67 bytes |
| Descripción breve de Play | `Find missing files before you deliver a gallery. Compare two lists offline.` | 75 |

[Hipótesis] Armá una lista de consultas con palabras que usen los clientes al describir un trabajo reciente. Contrastalas con los términos disponibles en Play. No se verificó volumen para los ejemplos en inglés. Para cada consulta, definí la pantalla que cumple la promesa y el primer resultado útil.

| Intención a validar | Primera captura con datos ficticios | Qué mirar después |
|---|---|---|
| `find missing wedding photos` | Informe con nombres faltantes y explicación de qué listas se compararon | Comparación completada y guardado del informe |
| `match client picks to filenames` | Dos listas, archivos elegidos y archivos listos para entregar | Importaciones correctas y comparación completada |
| `online client gallery` | [Hipótesis] Descartar si la app solo compara archivos locales | Evitar captar a quien necesita hosting |

## Cuándo segmentar y cuándo sortear variantes

| Uso | Herramienta y condiciones documentadas |
|---|---|
| Promesa distinta por canal en iOS | [Hecho-oficial] [Custom product pages](https://developer.apple.com/app-store/custom-product-pages/) admite hasta 70 páginas adicionales para iPhone y iPad, enlaces únicos, capturas, texto promocional y vistas previas. Se pueden asociar combinaciones únicas de palabras clave para aparecer en búsquedas. Los enlaces internos a una pantalla de la app requieren iOS o iPadOS 18 o posterior. Los metadatos pasan por revisión. |
| Experimento de iOS | [Hecho-oficial] [Product page optimization](https://developer.apple.com/help/app-store-connect/create-product-page-optimization-tests/overview-of-product-page-optimization) permite hasta tres tratamientos frente al original con asignación aleatoria. La app debe estar Ready for Distribution. Incluye íconos, capturas y vistas previas en iOS o iPadOS 15 o posterior. Excluye páginas personalizadas. Un lanzamiento que cambie el material bajo prueba puede alterar los resultados. |
| Promesa distinta por canal en Android | [Hecho-oficial] [Custom store listings](https://support.google.com/googleplay/android-developer/answer/9867158?hl=en) documenta hasta 50 fichas, segmentación por país, término, URL o campaña, entre otras. Un país se puede asignar a una sola ficha por territorio a la vez. Las traducciones se cargan aparte. Al elegir palabras, revisá qué variantes ortográficas y traducciones incluye cada grupo. |
| Experimento de Android | [Hecho-oficial] [Store listing experiments](https://support.google.com/googleplay/android-developer/answer/12053285?hl=en) funciona en fichas generales y personalizadas de apps publicadas. Permite hasta dos variantes contra la actual. El ensayo gráfico predeterminado excluye idiomas que ya tienen gráficos localizados. El localizado incluye descripciones y gráficos hasta en cinco idiomas. |

[Hipótesis] Si el tráfico viene de un tutorial para fotógrafos de bodas, enlazá una ficha dedicada. Compará resultados descriptivos con otros canales sin atribuir la diferencia al diseño. Para identificar el efecto de la captura, usá el sorteo nativo dentro de la misma ficha elegible. En iOS, el experimento de la ficha general no aísla la conversión de la personalizada.

## Protocolo que se puede ejecutar en consola

1. [Hipótesis] Registrá antes de empezar tienda, país o territorios incluidos, idioma, versión, fuente y fechas. Establecé el cambio mínimo que pagaría el trabajo, el máximo de tiempo o presupuesto y una regla para detener la prueba por errores. Si la consola solo permite elegir idioma, informá el resultado como prueba de esa localización.
2. [Hipótesis] Control A muestra las dos listas. Variante B muestra el informe final. Modificá únicamente la primera captura, con la misma tipografía, idioma y dispositivo. Mantené el precio, prueba gratuita, versión y adquisición estables. Anotá excepciones y promociones.
3. [Hecho-oficial] En [App Store Connect](https://developer.apple.com/help/app-store-connect-analytics/acquisition/product-page-optimization), aparecen resultados desde cinco primeras descargas asociadas al ensayo. La evaluación bayesiana requiere al menos 90 % de confianza para indicar mejor o peor rendimiento. [Hipótesis] Guardá referencia inicial, mejora relativa, intervalo y estado. Cinco descargas solo habilitan la vista.
4. [Hecho-oficial] En [Play Console](https://support.google.com/googleplay/android-developer/answer/12053285?hl=en) elegí métrica, proporción para variantes, efecto mínimo detectable y confianza. La consola estima volumen y tiempo. [Hipótesis] Para captar usuarios nuevos usá clics únicos en instalar. Si el tiempo estimado supera el presupuesto, simplificá a una variante o hacé antes una prueba de comprensión con usuarios.
5. [Hipótesis] Si la plataforma pide más datos al llegar al límite previsto, cerrá como inconcluso. Si hay empate y el cambio cuesta mantenerlo, conservá A. Si gana B, verificá activaciones, errores y pagos en las cohortes siguientes. Si faltan identificadores agregados por variante, ese control posterior sirve para detectar deterioros y no permite atribuir una venta individual a B.

### Ensayo de escritorio con números ficticios

[Cálculo propio] Con 10.000 impresiones elegibles en Play y 50 % destinado a dos variantes, el reparto esperado según [Google](https://support.google.com/googleplay/android-developer/answer/12053285?hl=en) sería 5.000 para A, 2.500 para B y 2.500 para C. Para practicar la lectura supongamos una exposición por visitante, reparto exacto y solo el botón Instalar.

| Grupo | Visitantes | Usuarios con clic | Tasa | Diferencia frente a A | Mejora relativa |
|---|---:|---:|---:|---:|---:|
| A | 5.000 | 500 | 10 % | — | — |
| B | 2.500 | 300 | 12 % | +2 puntos porcentuales | +20 % |
| C | 2.500 | 225 | 9 % | −1 punto porcentual | −10 % |

[Cálculo propio] Para B, `300 / 2.500 = 12 %` y `12 % / 10 % − 1 = 20 %`. Con esos datos se desconoce cuántos instalaron, pagaron o usaron el producto. [Hipótesis] Esperá la evaluación de la consola antes de adoptar la variante. No hay aquí resultados de una app argentina.

## Registro mínimo y decisión

[Hipótesis] Conservá una fila por período homogéneo y variante. Usá `ND` para dimensiones ocultas y `0` solo para ceros observados. Por separado, registrá la primera tarea y la primera compra según [atribución de apps](../redes-sociales/atribucion-apps.md). Usá datos agregados sin nombres de clientes, fotos, identificadores personales ni archivos de trabajo.

```csv
fecha_desde,fecha_hasta,tienda,version,territorio,idioma,fuente,ficha,experimento,variante,metrica,denominador,numerador,efecto_minimo,intervalo,estado,incidencias
```

[Hipótesis] Si crecen los clics y cae la proporción de gente que completa su primera tarea, revisá la promesa y los problemas de importación. Si la tarea funciona y falla la compra, pasá a [precios y pruebas](../decisiones/precios-y-pruebas.md). Cambiar el precio durante la prueba de capturas impediría separar esas dos explicaciones.
