# X desde Argentina · de la conversación en inglés a una prueba de producto

**[Hipótesis] 15/12/2026.** Si vendés software especializado, usá la [búsqueda avanzada](https://help.x.com/en/using-x/x-advanced-search) para encontrar personas que ya describen el problema. Probá respuestas útiles y publicaciones propias con demostraciones. Evaluá cuántas personas del mercado objetivo llegan a usar el producto. No encontré evidencia oficial de que una SIM estadounidense, el reloj o reinstalar la app garanticen distribución orgánica en EE. UU.

## El país puede significar cuatro cosas

**[Hecho-oficial] Consulta 15/12/2026.** La [ayuda de X sobre el país](https://help.x.com/en/managing-your-account/how-to-change-country-settings) distingue tres datos. La [configuración de tendencias](https://help.x.com/en/resources/recommender-systems/trends-recommendations) corresponde a otra función. Las páginas no muestran fecha editorial.

| Dato | Qué controla o refleja |
|---|---|
| Ubicación del perfil | Texto público y opcional. |
| País en los ajustes de cuenta | Dato privado asociado al país donde vivís. Personaliza tu experiencia y puede afectar qué contenido ves. |
| «Acerca de esta cuenta» | En perfiles públicos, X infiere la ubicación general a partir de las direcciones IP agregadas. Ofrece mostrar país o región. |
| Tendencias de una zona | Podés consultar temas populares de otra ubicación. En la detección de tendencias también interviene el contexto del autor, incluida su ubicación. |

**[Hipótesis] 15/12/2026.** Mantené los datos reales. Para estudiar demanda estadounidense cambiá la zona consultada en [Tendencias](https://help.x.com/en/resources/recommender-systems/trends-recommendations). Comprobá si el tema aparece en consultas de compradores antes de producir contenido. El país del perfil del autor, incluso si es correcto, no mide la procedencia de los lectores.

## Qué explica el código público y qué omiten los tutoriales

**[Hecho-oficial] 15/12/2026.** Se revisó la [versión 613091d del algoritmo publicada por xAI](https://github.com/xai-org/x-algorithm/blob/613091db2800fe843e3a3957eb3edf44e71215aa/README.md). Describe una implementación sujeta a experimentos y configuración. Parte de las reglas y de los insumos no es pública. No se inspeccionaron cuentas ni sistemas internos de X.

| Superficie | Evidencia | Consecuencia a probar |
|---|---|---|
| Para ti | [Hecho-oficial] 15/12/2026. X combina publicaciones de cuentas seguidas y de afuera de la red. La [ayuda del feed](https://help.x.com/en/using-x/x-timeline) menciona popularidad e interacción dentro de la red del lector. | [Hipótesis] Una demostración que se entiende sin conocer al autor puede captar a alguien nuevo. |
| Selección y orden | [Hecho-oficial] Actualizaciones del [14/08 y 13/10/2026](https://github.com/xai-org/x-algorithm/blob/613091db2800fe843e3a3957eb3edf44e71215aa/README.md). Se ponderan probabilidades y valores estimados por lector, entre ellos el tiempo de lectura. También se entrenó la recuperación para identificar publicaciones leídas hasta el final. | [Hipótesis] Evitá tablas virales que convierten cada respuesta en una cantidad fija de «me gusta». Probá si aporta terminar la explicación en el propio post. |
| Responder un hilo | [Hecho-oficial] 15/12/2026. El [filtro OONRetweetReplyFilter](https://github.com/xai-org/x-algorithm/blob/613091db2800fe843e3a3957eb3edf44e71215aa/README.md) describe la exclusión de ciertas respuestas y republicaciones de cuentas no seguidas en ese proceso de selección. El [orden dentro de la conversación](https://help.x.com/en/using-x/x-timeline) considera otras señales, como si respondió el autor original. | [Hipótesis] Evaluá una respuesta por el diálogo que generó en ese hilo. Publicá por separado una solución original que también pueda descubrirse fuera de la conversación. |
| Búsqueda | [Hecho-oficial] 15/12/2026. [Top y Latest](https://help.x.com/en/resources/recommender-systems/search-recommendations) ordenan de forma diferente. En Latest intervienen la coincidencia de términos y el orden de publicación. | [Hipótesis] Usá Latest para localizar problemas actuales y Top para estudiar qué explicaciones ya circulan. |

## Experimento para una app de inventario

**[Hipótesis] 15/12/2026.** En la [búsqueda avanzada](https://help.x.com/en/using-x/x-advanced-search), con sesión iniciada, elegí inglés, un intervalo reciente y una frase exacta. Por ejemplo, probá «inventory counts are off» o «duplicate SKUs». Agregá «Shopify» si corresponde. La restricción por lugar, cuando esté disponible, puede dejar afuera mensajes sin ubicación. Evitá inferir el país por el idioma.

1. Clasificá resultados en problemas de vendedores, tutoriales, anuncios y conversaciones entre desarrolladores. Priorizá los problemas en los que podés demostrar una solución.
2. Respondé manualmente cuando puedas aportar. Por ejemplo, «Do the mismatches appear after returns or after stock imports? A quick check is to compare the exported SKU with the value after trimming spaces». Si ofrecés un producto propio, aclaralo.
3. Prepará una publicación independiente con un archivo ficticio, una captura del error, el método para reproducirlo y el resultado. Otra variante puede mostrar exactamente qué casos quedan sin resolver. Usá el mismo destino y una etiqueta de campaña por variante.
4. Medí por separado respuestas de personas del segmento, sesiones por país estimado, pruebas que lograron importar un archivo y pedidos pagos por mercado. Separá tráfico orgánico y publicidad. Registrá «desconocido» cuando falte país. Usá la [plantilla de experimentos](../experimentos/plantilla.md).

**[Hecho-oficial] Consulta 15/12/2026.** El [contador de vistas](https://help.x.com/en/using-x/view-counts) puede incluir lecturas repetidas y las del propio autor. No demuestra cuántos compradores distintos vieron una publicación. No pude confirmar un informe geográfico orgánico por publicación disponible para todas las cuentas.

## Cómo revisar una caída de alcance

**[Hecho-oficial] 18/09/2026, consultado el 15/12/2026.** xAI documenta [Under the Hood](https://github.com/xai-org/x-algorithm/blob/613091db2800fe843e3a3957eb3edf44e71215aa/README.md) como piloto de transparencia. El informe reúne estadísticas de etiquetas que afectan la visibilidad de cuentas o posts, incluidas restricciones de país por requerimientos legales. La propia documentación enlaza el [acceso al informe](https://x.com/i/jf/under_the_hood). Disponibilidad en cada cuenta sin comprobar.

**[Hipótesis] 15/12/2026.** Si tenés acceso al [piloto](https://github.com/xai-org/x-algorithm/blob/613091db2800fe843e3a3957eb3edf44e71215aa/README.md), contrastá avisos, etiquetas y fechas con la caída. Compará publicaciones equivalentes con la misma antigüedad. Diferenciá impresiones bajas, desaparición de búsquedas y restricciones notificadas. La falta de un informe o un descenso aislado dejan la causa abierta.

## Pauta, automatización y cobro

- **[Hecho-oficial] Consulta 15/12/2026.** [X Ads](https://help.x.com/en/business-and-advertising/about-eligibility-for-x-ads) incluye Argentina entre países de autoservicio. Exige verificación admitida según categoría, perfil en condiciones y URL pública funcional. [Estados Unidos](https://business.x.com/es/targeting/geo-and-language) figura como destino. Alta, tarjeta, costos y entrega de una cuenta local sin probar.
- **[Hecho-oficial] Consulta 15/12/2026.** La [segmentación paga](https://help.x.com/en/business-and-advertising/geo-gender-and-language-targeting) combina ubicación e idioma. Usa ubicación actual y reciente. Si incluís Estados Unidos y California, abarcás el país entero. Para limitarte al estado, seleccioná solo California. Elegir varios idiomas incluye a quien entienda al menos uno. El idioma se infiere a partir del perfil y la actividad.
- **[Hecho-oficial] Abril de 2025.** La [política de autenticidad](https://help.x.com/en/rules-and-policies/authenticity) permite cuentas de marca localizadas por idioma. Prohíbe la amplificación coordinada, la compra de cuentas y otras manipulaciones.
- **[Hecho-oficial] Abril de 2026.** Las [reglas de automatización](https://help.x.com/en/rules-and-policies/x-automation) prohíben respuestas automáticas basadas solo en búsquedas por palabra clave y mensajes directos automatizados no solicitados. Seguir a una cuenta no equivale a aceptar respuestas automáticas. Para los flujos permitidos se exige intención previa, baja fácil y una respuesta automática por interacción. Los bots que contestan con IA requieren autorización previa, expresa y escrita de X. El abuso puede ocasionar exclusión de búsquedas o suspensión.
- **[Hecho-oficial] Consulta 15/12/2026.** [Original Content Rewards](https://help.x.com/en/using-x/original-content-rewards) incluye Argentina. Las impresiones de respuestas se excluyen del umbral de solicitud y las publicaciones creadas o publicadas por medios automatizados son inelegibles para el pago. No se confirmó cómo clasifica cada herramienta de programación. Ver [requisitos, mínimo y cobro](../foros/x-twitter.md).

**[Hipótesis] 15/12/2026.** Con los datos de la [prueba](../experimentos/plantilla.md), mantené el canal cuando aparecen pruebas de uso y pagos atribuibles a EE. UU. Si solo interactúan otros creadores, cambiá el vocabulario y las conversaciones antes de pagar por verificación o pauta.
