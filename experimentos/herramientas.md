# Herramientas locales para validar una operación desde Argentina

**15/12/2026.** Descargá la versión completa del repositorio y descomprimila. Abrí [Herramientas](../docs/herramientas.html) o [SaaS e IA](../docs/saas.html) en un navegador con JavaScript. Los enlaces entre páginas necesitan la carpeta completa. Para comprobar una fuente sí necesitás conexión. GitHub puede mostrar el código en lugar de ejecutar el archivo.

Los formularios trabajan en memoria. Exportá antes de recargar y conservá tus CSV fuera del repositorio. No pegues datos de clientes, enlaces firmados, identificadores, cuentas ni credenciales. Las fuentes son públicas y los datos de muestra son ficticios. Los supuestos comerciales, tributarios y de costos quedan a cargo de quien los aplica.

## Cómo sacar una decisión de cada pantalla

| Pregunta | Acción | Límite |
|---|---|---|
| ¿Qué problema vale una demo? | En Oportunidades, compará las [siete propuestas](../sintesis/oportunidades-eeuu.md) con la misma prueba. [Hipótesis] Usá cero si falta evidencia, uno si hay un indicio y dos si lo probaste. Guardá el detalle privado que justifica cada elección. | [Cálculo propio] La suma da de 0 a 10. Un puntaje alto no acredita ventas. Un impedimento legal o falta de margen puede descartar una idea con alto puntaje. |
| ¿Cuánto uso puedo incluir? | En [SaaS e IA](../docs/saas.html), cambiá precio, costos, altas pagas, consumo de IA y abandono. Contrastá el [costo por cuenta](../decisiones/economia-ia.md) y la [reserva](../decisiones/continuidad.md). | [Hipótesis] Probá también una cuenta intensiva. No extrapoles el uso promedio a todos los clientes ni tomes una proyección como saldo bancario. |
| ¿Qué conversión necesita un anuncio? | En Simular anuncios, incluí el costo de la pieza, los reembolsos y la entrega. [Cálculo propio] Compará el escenario base, la mitad de la tasa y 1,5 veces esa tasa, acotada a 100 %. | [Hipótesis] Si la tarifa de la red o la cuenta impide la entrega en EE. UU., descartá antes la ruta. [Disponibilidad](../redes-sociales/publicidad-desde-argentina.md). |
| ¿Qué plan de redes alcanza? | En Gestores, seleccioná una, cinco o diez marcas. [Cálculo propio] Una persona, cuatro perfiles por marca y cuatro videos originales al mes por marca, adaptados a cada red. | [Hipótesis] Verificá [límites, perfiles, funciones y API](../redes-sociales/produccion.md) antes de pagar. Celda vacía significa precio sin comprobar. Cero indica un plan gratuito en el escenario elegido. |
| ¿Qué pieza originó una visita? | Generá un enlace por pieza y probá su destino en un entorno de prueba. [Hipótesis] Usá nombres sin datos personales y comprobá que la página conserve la campaña tras redirecciones. | Sustituye las etiquetas UTM previas, unifica minúsculas y retira tildes. Una etiqueta identifica un enlace, no acredita venta ni país. [Atribución](../redes-sociales/atribucion-web.md). |
| ¿Qué fecha tengo que revisar? | En Calendario, filtrá, tildá filas y exportá. Elegí por separado los recordatorios voluntarios. Confirmá cada obligación con el profesional y el banco. | Solo se exportan filas seleccionadas **visibles**. La alerta relativa de siete días puede haber pasado. Se simulan días hábiles con inhábiles manuales. [Supuestos y fuentes](../argentina/agenda.md). |
| ¿Qué evidencia hay de Argentina? | En Casos, filtrá por actividad, fuente y etapa. Leé el campo «Por comprobar» y la [definición de cada categoría](../casos/observatorio.md). | La categoría pago puede ser gasto declarado por el cliente. No enlaza automáticamente el vendedor con una acreditación. |
| ¿Cambió una regla? | En Radar, filtrá por entidad, abrí la fuente y cotejá el texto, la fecha de vigencia y las excepciones. [Hipótesis] Anotá el texto anterior y el nuevo, más el documento afectado. | El radar es una foto fechada. Los [controles editoriales](../recursos/fuentes-a-monitorear.md) y la revisión de un cambio son independientes de la apertura del HTML. |

## Reproducir el ejemplo de pauta

**[Cálculo propio] 15/12/2026.** Ejemplo de una sola compra por comprador, en USD. La producción se paga una vez y el costo variable se consume incluso si hay devolución total. No descuenta impuestos personales, demora de acreditación ni costos adicionales que no se hayan ingresado. [Margen observado por campaña](margen-por-campania.md).

1. Con 200 de pauta y CPM 10 se proyectan 20.000 impresiones. Si el 1,5 % hace clic y el 3 % de los clics genera un primer pago, se proyectan 300 clics y 9 pagos.
2. Con una reversión del 10 %, quedan 8,1 compras esperadas. Una venta vale 49 y el costo por alta es 9. Cada alta aporta en promedio 49 × 0,90 − 9 = 35,10 antes de captación.
3. Con producción de 50, margen = 9 × 35,10 − 200 − 50 = **65,90**. Costo por comprador neto = 250 / 8,1 ≈ 30,86. Conversión de equilibrio = 250 / (300 × 35,10) ≈ 2,37 %.
4. Pagos esperados por dólar = 9 / 200. Para un margen de 100 se necesitan (100 + 50) / ((9 / 200) × 35,10 − 1) de pauta. Redondeado hacia arriba al centavo da **258,85**. Si el denominador es cero o negativo, aumentar el gasto no cubre un objetivo positivo. El resultado depende de que los costos y las tasas se mantengan.

## Ensayo adicional de videos

**[Hipótesis] 15/12/2026.** Elegí el diseño antes de mirar las cifras. Usá una métrica con país conocido y la misma ventana para cada pieza. Si el panel incluye EE. UU. en «Otros», dejá la fila incompleta. El cero se reserva para una observación real. Exportá antes de cambiar métrica o diseño.

- **[Cálculo propio] Comparación por pares.** Cada fila enfrenta A y B comparables. La vista informa medianas por columna y mediana de las diferencias B − A de los pares completos. Son estadísticas distintas. En el ejemplo inicial la diferencia mediana es 11. Se excluye una vez cada par y, por separado, el que contiene la pieza máxima. Si hay empate se retira el primer par máximo.
- **[Cálculo propio] Antes y después con control.** A es la referencia y B el período posterior. Los tres primeros pares pertenecen a la serie intervenida y los tres últimos al control. Se resta la mediana de los cambios del control a la mediana de los cambios de la intervenida. La pantalla exige los seis pares. El rango al excluir uno por vez es un diagnóstico de sensibilidad. No es un intervalo de confianza. [Protocolo de 30 días](distribucion-argentina.md).

## Controles para reproducir la edición

Desde la raíz del repositorio, usá `python3 recursos/herramientas.py --check`, `node pruebas/test-herramientas.cjs` y `node pruebas/test-saas.cjs`. El generador sin la opción de control recompila el HTML a partir de [mercado](../recursos/oportunidades.json), [planes](../recursos/gestores.json), [agenda](../recursos/agenda.json), [radar](../recursos/radar.json) y [casos](../recursos/casos-ar.json). Los tests ejecutan la lógica del HTML generado con un DOM simulado. La apariencia, el portapapeles, el comportamiento del calendario al importar y los servicios externos requieren controles adicionales en el entorno del lector.
