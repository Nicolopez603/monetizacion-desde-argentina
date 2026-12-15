# Bluesky desde Argentina · encontrar lectores en inglés y cobrar afuera de la red

**[Hipótesis] 15/12/2026.** Probá este canal si ofrecés herramientas, publicaciones o membresías para un oficio que ya conversa en inglés. Buscá interlocutores, mostrá una solución y usá un enlace medible. Las fuentes consultadas no prueban que cambiar el país del dispositivo mejore el alcance en EE. UU. Tampoco encontré una tarifa oficial de Bluesky por impresiones para residentes argentinos.

## Cómo encontrar a la comunidad

| Mecanismo | Qué respalda la fuente |
|---|---|
| Feeds temáticos | [Hecho-oficial] [26/01/2026](https://bsky.social/about/blog/01-26-2026-whats-next-at-bluesky). Hay selecciones temáticas mantenidas por comunidades. El anuncio diferencia esas funciones existentes de planes futuros de curaduría. Cada feed puede usar criterios distintos. |
| Búsqueda | [Hecho-oficial] [31/05/2024, posiblemente desactualizado](https://bsky.social/about/blog/05-31-2024-search). Se documentan frases exactas, hashtags y filtros por idioma, período y dominio. Comprobá que siguen funcionando en la interfaz elegida. |
| Starter Packs | [Hecho-oficial] [26/06/2024, posiblemente desactualizado](https://bsky.social/about/blog/06-26-2024-starter-packs). Estas selecciones recomiendan cuentas y feeds. La inclusión en una lista no acredita alcance geográfico ni ventas. |
| Tráfico propio | [Hecho-oficial] [22/10/2026](https://bsky.social/about/blog/10-22-2026-introducing-profile-links). En Edit Profile → Links se pueden ordenar enlaces a un sitio, newsletter o página de pago. Patreon y Ko-fi aparecen como botones destacados y el cobro queda en el servicio externo. |
| Transmisiones | [Hecho-oficial] [26/01/2026](https://bsky.social/about/blog/01-26-2026-whats-next-at-bluesky). El anuncio describe la beta Live Now que permite llevar visitantes a una transmisión de Twitch. Disponibilidad individual sin verificar. Ver [cómo medir el país en Twitch](twitch.md). |

## Caso de prueba para una herramienta de datos

**[Hipótesis] 15/12/2026.** Sin atribuirle resultados observados a ningún creador, esta prueba busca distinguir público angloparlante de compradores en EE. UU.

1. Usá la [búsqueda](https://bsky.social/about/blog/05-31-2024-search) para comparar `lang:en "county data"` y `lang:en "census tracts"`. Sumá `domain:census.gov` para descubrir conversaciones que enlazan esa fuente. Leé quién describe una tarea concreta y quién solo comparte noticias. Una cita a una fuente estadounidense no prueba residencia.
2. Ubicá un feed activo y revisá sus condiciones de inclusión. Prepará un ejemplo con datos públicos agregados o ficticios. Por ejemplo, mostrale a un lector cómo detectar cuando una planilla pierde ceros iniciales en códigos geográficos. Compartí una vista previa útil sin exigir un registro para entenderla.
3. En el [perfil](https://bsky.social/about/blog/10-22-2026-introducing-profile-links) enlazá a la demostración con `utm_source=bluesky`, `utm_medium=organic` y `utm_content=perfil`. Si publicás un enlace contextual, cambiá solo la identificación de origen, por ejemplo a `utm_content=demo_csv`. Si no controlás el destino o se pierden los parámetros, anotá la atribución como desconocida.
4. Separá visitas agregadas por país estimado, personas que completan la demostración y pedidos por país de facturación cuando esté disponible. No pude confirmar un desglose nativo de país para todas las impresiones orgánicas. Si el país solo se conoce al salir, reportá la proporción estadounidense entre sesiones medibles. No la extrapoles a quienes leyeron el post.

## Del enlace al dinero en Argentina

**[Hecho-oficial] 12/12/2026.** [Patreon](https://support.patreon.com/hc/en-us/articles/39694936541965-Payouts-guide-for-creators-outside-of-the-US) lista Argentina para retiro bancario de saldo USD convertido a ARS mediante Payoneer. La transferencia tiene mínimo de USD 10 y cuesta 1,55 % del importe más USD 0,25. El alta, las comisiones sobre las ventas, los controles de identidad y el retiro son etapas distintas. Para la ruta completa ver [Patreon con banco argentino](../decisiones/ingresos-de-creadores.md#patreon-con-banco-argentino).

**[Cálculo propio] 15/12/2026.** Con USD 100 ya disponibles después de los costos de venta, el [retiro](https://support.patreon.com/hc/en-us/articles/39694936541965-Payouts-guide-for-creators-outside-of-the-US) costaría USD 1,80. Cuatro retiros de USD 25 sumarían USD 2,55 en comisiones, calculadas sin redondeos intermedios. El proveedor puede redondear cada operación. Diferencia teórica de USD 0,75, sin tipo de cambio, tiempos, otros cargos ni impuestos. No es una recomendación de postergar ingresos. Confirmá documentación y plazos con tu [banco y contador](../argentina/impuestos-y-normativa.md#4-para-confirmar-con-el-contador-lista-para-llevar).

**[Hecho-oficial] 19/09/2025, consultado 15/12/2026.** Las [reglas de Bluesky](https://bsky.social/about/support/community-guidelines) exigen identificar la naturaleza comercial de publicaciones promocionales y patrocinios. Prohíben el spam, la repetición que interrumpe conversaciones y la manipulación artificial de seguidores e interacciones.

**[Hipótesis] 15/12/2026.** Si las publicaciones generan conversación pero pocas visitas, probá otra muestra o una página más concreta. Si llegan pruebas de uso desde EE. UU., medí cuántas se convierten en pagos o renovaciones antes de automatizar la publicación. Guardá el registro en tu [experimento privado](../experimentos/plantilla.md).
