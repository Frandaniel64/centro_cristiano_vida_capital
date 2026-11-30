# Voseo rioplatense, Pro Templo sin aportes y SEO local (2026-11-30)

Un miembro comentó que el "tú" suena a extranjero. Este cambio pasa al voseo todo lo
que está escrito en el código (web, emails y mensajes de la API que ve el público),
cambia cómo se ve Pro Templo cuando todavía no hay aportes y ajusta SEO/GEO.
Las rutas no cambian (`/visitanos` sigue igual).

## 1. Textos del código (antes → después)

| Archivo | Antes | Después |
|---|---|---|
| `apps/web/src/components/Header.astro` | Planea tu visita | Planeá tu visita |
| `apps/web/src/components/Footer.astro` | Planea tu visita | Planeá tu visita |
| `apps/web/src/components/Footer.astro` | >Síguenos< | >Seguinos< |
| `apps/web/src/layouts/Base.astro` | Planea tu visita | Planeá tu visita |
| `apps/web/src/data/estaticos.ts` | label: 'Visítanos' | label: 'Visitanos' |
| `apps/web/src/lib/llms.ts` | ['Visítanos', '/visitanos'] | ['Visitanos', '/visitanos'] |
| `apps/web/src/pages/index.astro` | Planea tu visita | Planeá tu visita (×2) |
| `apps/web/src/pages/index.astro` | Conoce nuestra historia | Conocé nuestra historia |
| `apps/web/src/pages/index.astro` | // El lema se muestra con la última palabra en verde: "Hay lugar para ti." | // El lema se muestra con la última palabra en verde: "Hay lugar para vos." |
| `apps/web/src/data/estaticos.ts` | Mientras tú estás en la reunión, los chicos aprenden y juegan. | Mientras vos estás en la reunión, los chicos aprenden y juegan. |
| `apps/web/src/data/estaticos.ts` | titulo: 'Ven como estés' | titulo: 'Vení como estés' |
| `apps/web/src/data/estaticos.ts` | 'Elige tu monto' | 'Elegí tu monto' |
| `apps/web/src/data/estaticos.ts` | 'Recibe tu voucher', texto: 'Lo pagas el domingo | 'Recibí tu voucher', texto: 'Lo pagás el domingo |
| `apps/web/src/data/estaticos.ts` | 'Mira cómo sube la pared', texto: 'Cada USD 100 levanta un ladrillo. Lo ves aquí en tiempo real.' | 'Mirá cómo sube la pared', texto: 'Cada USD 100 levanta un ladrillo. Lo ves acá en tiempo real.' |
| `apps/web/src/pages/pro-templo.astro` | Suma tu voucher y mira cómo sube la pared en tiempo real. | Sumá tu voucher y mirá cómo sube la pared en tiempo real. |
| `apps/web/src/components/FormVoucher.astro` | ¿Cómo quieres aparecer en la web? | ¿Cómo querés aparecer en la web? |
| `apps/web/src/components/FormVoucher.astro` | Revisa tu email: te mandamos las instrucciones. | Revisá tu email: te mandamos las instrucciones. |
| `apps/web/src/components/FormVoucher.astro` | Guarda tu número: lo vas a necesitar para pagar. | Guardá tu número: lo vas a necesitar para pagar. |
| `apps/web/src/components/FormVoucher.astro` | 'Elige un monto o escribe uno en dólares, sin centavos.' | 'Elegí un monto o escribí uno en dólares, sin centavos.' |
| `apps/web/src/components/FormVoucher.astro` | 'Escribe tu nombre y apellido.' | 'Escribí tu nombre y apellido.' |
| `apps/web/src/components/FormVoucher.astro` | 'Escribe cómo quieres aparecer.' | 'Escribí cómo querés aparecer.' |
| `apps/web/src/pages/pro-templo/voucher/[numero].astro` | Acércate a la mesa Pro Templo el domingo después de la reunión y di tu número | Acercate a la mesa Pro Templo el domingo después de la reunión y decí tu número |
| `apps/web/src/pages/pro-templo/voucher/[numero].astro` | Si ya pagaste o quieres pagarlo ahora, escríbenos y lo reactivamos. | Si ya pagaste o querés pagarlo ahora, escribinos y lo reactivamos. |
| `apps/web/src/pages/pro-templo/voucher/[numero].astro` | Si crees que es un error, escríbenos. | Si creés que es un error, escribinos. |
| `apps/web/src/pages/pro-templo/voucher/[numero].astro` | Revisa el número en el email que te mandamos. Si el problema sigue, escríbenos. | Revisá el número en el email que te mandamos. Si el problema sigue, escribinos. |
| `apps/web/src/pages/pro-templo/voucher/[numero].astro` | Prueba de nuevo en unos minutos. Tu voucher sigue registrado. | Probá de nuevo en unos minutos. Tu voucher sigue registrado. |
| `apps/web/src/lib/api.ts` | 'Acércate a la mesa Pro Templo el domingo después de la reunión y di tu número.' | 'Acercate a la mesa Pro Templo el domingo después de la reunión y decí tu número.' |
| `apps/web/src/lib/api.ts` | 'Transfiere a la cuenta en dólares de la iglesia y responde el email | 'Transferí a la cuenta en dólares de la iglesia y respondé el email |
| `apps/web/src/lib/api.ts` | Revisa tu conexión y prueba de nuevo. | Revisá tu conexión y probá de nuevo. |
| `apps/web/src/lib/api.ts` | Espera un rato y prueba de nuevo. | Esperá un rato y probá de nuevo. |
| `apps/web/src/lib/api.ts` | 'Algo salió mal de nuestro lado. Prueba de nuevo en unos minutos.' | 'Algo salió mal de nuestro lado. Probá de nuevo en unos minutos.' |
| `apps/web/src/lib/validar.ts` | 'Escribe tu email.' | 'Escribí tu email.' |
| `apps/web/src/lib/validar.ts` | 'Revisa el email: le falta | 'Revisá el email: le falta |
| `apps/web/src/lib/validar.ts` | Incluye el código de área | Incluí el código de área |
| `apps/web/src/components/FormVisita.astro` | Avísanos que vienes | Avisanos que venís |
| `apps/web/src/components/FormVisita.astro` | 'Escribe tu nombre para que sepamos a quién recibir.' | 'Escribí tu nombre para que sepamos a quién recibir.' |
| `apps/web/src/pages/visitanos.astro` | titulo="Planea tu visita" | titulo="Planeá tu visita" |
| `apps/web/src/pages/visitanos.astro` | <h1 class="d h1">Planea tu | <h1 class="d h1">Planeá tu |
| `apps/web/src/pages/visitanos.astro` | Y si quieres, avísanos y te esperamos en la puerta. | Y si querés, avisanos y te esperamos en la puerta. |
| `apps/web/src/pages/en-vivo.astro` | descripcion="Mira la reunión en vivo | descripcion="Mirá la reunión en vivo |
| `apps/web/src/pages/en-vivo.astro` | aria-label="Síguenos en redes" | aria-label="Seguinos en redes" |
| `apps/web/src/pages/en-vivo.astro` | Pronto vas a encontrar aquí las prédicas | Pronto vas a encontrar acá las prédicas |
| `apps/web/src/pages/eventos/index.astro` | Agéndalos y trae a alguien contigo. | Agendalos y traé a alguien con vos. |
| `apps/web/src/pages/eventos/index.astro` | Planea tu visita | Planeá tu visita |
| `apps/web/src/pages/ministerios/index.astro` | Encuentra el tuyo y súmate cuando quieras | Encontrá el tuyo y sumate cuando quieras |
| `apps/web/src/pages/ministerios/index.astro` | Pronto vas a encontrar aquí todos | Pronto vas a encontrar acá todos |
| `apps/web/src/pages/ministerios/index.astro` | Planea tu visita | Planeá tu visita |
| `apps/web/src/pages/404.astro` | Aquí no <span | Acá no <span |
| `apps/web/src/pages/404.astro` | La página que buscas no existe | La página que buscás no existe |
| `apps/web/src/pages/404.astro` | Planea tu visita | Planeá tu visita |
| `apps/web/src/pages/en-construccion.astro` | Muy pronto vas a encontrar aquí | Muy pronto vas a encontrar acá |
| `apps/web/src/pages/en-construccion.astro` | Hay lugar para <span class="text-verde-oscuro">ti</span>. | Hay lugar para <span class="text-verde-oscuro">vos</span>. |
| `apps/web/src/pages/privacidad.astro` | 'Cuando pides un voucher | 'Cuando pedís un voucher |
| `apps/web/src/pages/privacidad.astro` | la forma de pago, cómo quieres aparecer en la web | la forma de pago, cómo querés aparecer en la web |
| `apps/web/src/pages/privacidad.astro` | 'Cuando nos avisas que vienes: | 'Cuando nos avisás que venís: |
| `apps/web/src/pages/privacidad.astro` | apareces como “Alguien de la familia” | aparecés como “Alguien de la familia” |
| `apps/web/src/pages/privacidad.astro` | 'Puedes pedirnos ver, corregir o borrar | 'Podés pedirnos ver, corregir o borrar |
| `apps/web/src/pages/privacidad.astro` | cuando completas un formulario | cuando completás un formulario |
| `apps/web/src/data/ejemplo.ts` | lema: 'Hay lugar para ti.' | lema: 'Hay lugar para vos.' |
| `apps/web/src/data/ejemplo.ts` | camina junta en la fe. Ven como estés. | camina junta en la fe. Vení como estés. |
| `apps/web/src/data/ejemplo.ts` | 'Si quieres, oramos por ti.' | 'Si querés, oramos por vos.' |
| `apps/web/src/data/ejemplo.ts` | 'Claro. Avísanos con el formulario | 'Claro. Avisanos con el formulario |
| `apps/web/src/data/ejemplo.ts` | Los registras en la entrada y los retiras al final. | Los registrás en la entrada y los retirás al final. |
| `apps/web/src/data/ejemplo.ts` | Eliges el monto, lo pagas y recibes un voucher | Elegís el monto, lo pagás y recibís un voucher |
| `apps/web/src/data/ejemplo.ts` | la iglesia no es un edificio: eres tú. | la iglesia no es un edificio: sos vos. |
| `apps/web/src/data/ejemplo.ts` | Aquí hay lugar para ti, para tus preguntas | Acá hay lugar para vos, para tus preguntas |
| `apps/web/src/data/ejemplo.ts` | Si llegas sin conocer a nadie, en una hora ya tienes amigos. | Si llegás sin conocer a nadie, en una hora ya tenés amigos. (×2) |
| `apps/web/src/data/ejemplo.ts` | 'Puedes invitar a tu familia y amigos' | 'Podés invitar a tu familia y amigos' |
| `apps/web/src/data/ejemplo.ts` | Puedes invitar a tu familia y a tus amigos. | Podés invitar a tu familia y a tus amigos. |
| `apps/web/src/data/ejemplo.ts` | Si te quieres bautizar, | Si te querés bautizar, |
| `apps/web/src/lib/llms.test.ts` | lema: 'Hay lugar para ti.' | lema: 'Hay lugar para vos.' |
| `apps/web/src/lib/llms.test.ts` | > Hay lugar para ti. | > Hay lugar para vos. |
| `apps/web/src/lib/llms.test.ts` | '- [Visítanos](https://ccvidacapital.org/visitanos)' | '- [Visitanos](https://ccvidacapital.org/visitanos)' |
| `apps/api/src/comun/emails/plantillas.ts` | Si vienes con chicos, hay espacio | Si venís con chicos, hay espacio |
| `apps/api/src/pro-templo/reglas.ts` | Acércate a la mesa Pro Templo el domingo después de la reunión y di tu número | Acercate a la mesa Pro Templo el domingo después de la reunión y decí tu número |
| `apps/api/src/pro-templo/reglas.ts` | `Transfiere a esta cuenta y responde ${elEmail} | `Transferí a esta cuenta y respondé ${elEmail} |
| `apps/api/src/pro-templo/reglas.ts` | `Responde ${elEmail} y tesorería | `Respondé ${elEmail} y tesorería |
| `apps/api/src/pro-templo/reglas.spec.ts` | Acércate a la mesa Pro Templo el domingo después de la reunión y di tu número | Acercate a la mesa Pro Templo el domingo después de la reunión y decí tu número (×2) |
| `apps/api/src/pro-templo/reglas.spec.ts` | Transfiere a esta cuenta y responde | Transferí a esta cuenta y respondé (×3) |
| `apps/api/src/pro-templo/reglas.spec.ts` | 'Responde  | 'Respondé  (×2) |
| `apps/api/src/comun/emails/plantillas.spec.ts` | 'Responde este email | 'Respondé este email |
| `apps/api/src/comun/contacto.ts` | 'Escribe tu email para que podamos escribirte.' | 'Escribí tu email para que podamos escribirte.' |
| `apps/api/src/comun/contacto.ts` | 'Revisa el email: le falta | 'Revisá el email: le falta |
| `apps/api/src/comun/contacto.ts` | 'Escribe tu número de WhatsApp.' | 'Escribí tu número de WhatsApp.' |
| `apps/api/src/comun/contacto.ts` | Incluye el código de área | Incluí el código de área |
| `apps/api/src/comun/anti-spam.service.ts` | Recarga la página y prueba de nuevo. | Recargá la página y probá de nuevo. |
| `apps/api/src/pro-templo/crear-voucher.dto.ts` | 'Elige un monto en dólares, sin centavos.' | 'Elegí un monto en dólares, sin centavos.' |
| `apps/api/src/pro-templo/crear-voucher.dto.ts` | 'Escribe tu nombre y apellido.' | 'Escribí tu nombre y apellido.' |
| `apps/api/src/pro-templo/crear-voucher.dto.ts` | 'Elige cómo quieres aparecer.' | 'Elegí cómo querés aparecer.' |
| `apps/api/src/pro-templo/crear-voucher.dto.ts` | 'Escribe cómo quieres aparecer (hasta 60 letras).' | 'Escribí cómo querés aparecer (hasta 60 letras).' |
| `apps/api/src/pro-templo/crear-voucher.dto.ts` | 'Elige cómo lo vas a pagar.' | 'Elegí cómo lo vas a pagar.' |
| `apps/api/src/visitas/crear-visita.dto.ts` | 'Escribe tu nombre para que sepamos a quién recibir.' | 'Escribí tu nombre para que sepamos a quién recibir.' |
| `apps/api/test/app.e2e-spec.ts` | 'Escribe tu email para que podamos escribirte.' | 'Escribí tu email para que podamos escribirte.' (×2) |
| `apps/api/src/contenido/textos-iniciales.ts` | lema: 'Hay lugar para ti.' | lema: 'Hay lugar para vos.' |
| `apps/api/src/contenido/textos-iniciales.ts` | camina junta en la fe. Ven como estés. | camina junta en la fe. Vení como estés. |
| `apps/api/src/contenido/textos-iniciales.ts` | 'Si quieres, oramos por ti.' | 'Si querés, oramos por vos.' |
| `apps/api/src/contenido/textos-iniciales.ts` | 'Claro. Avísanos con el formulario | 'Claro. Avisanos con el formulario |
| `apps/api/src/contenido/textos-iniciales.ts` | Los registras en la entrada y los retiras al final. | Los registrás en la entrada y los retirás al final. |
| `apps/api/src/contenido/textos-iniciales.ts` | Eliges el monto, lo pagas y recibes un voucher | Elegís el monto, lo pagás y recibís un voucher |
| `apps/api/src/contenido/textos-iniciales.ts` | la iglesia no es un edificio: eres tú. | la iglesia no es un edificio: sos vos. |
| `apps/api/src/contenido/textos-iniciales.ts` | Aquí hay lugar para ti, para tus preguntas | Acá hay lugar para vos, para tus preguntas |
| `apps/api/src/comun/emails/marco.ts` | Hay lugar para ti. (franja de todos los emails) | Hay lugar para vos. |
| `apps/api/src/comun/emails/plantillas.spec.ts` | 'responde este email con la foto del comprobante' | 'respondé este email con la foto del comprobante' |
| `apps/api/test/contenido.e2e-spec.ts` | lema 'Hay lugar para ti.' | 'Hay lugar para vos.' |

No se tocaron (son para el staff y ya están en voseo): panel admin y mensajes de
`/api/admin/*`. `textos-iniciales.ts` es solo el seed del panel: cambiarlo no toca
lo que ya está en la base.

## 2. SEO y GEO (antes → después)

| Dónde | Antes | Después |
|---|---|---|
| Inicio · meta description / og / twitter | Iglesia cristiana en Buenos Aires. Domingos 10 h en Camarones 2201, CABA. Ven como estés. | Iglesia cristiana evangélica en La Paternal, CABA (Buenos Aires). Domingos 10 h en Camarones 2201. Vení como estés. |
| Inicio · JSON-LD | `Church` con nombre, dirección (calle, CABA, AR), redes y reunión del domingo | `@graph` con `Church` (+ `alternateName`, `description`, `logo`, `image`, `addressRegion: CABA`, `containedInPlace: La Paternal, Buenos Aires`, `hasMap`, evento con `inLanguage: es-AR` y dirección postal) y `WebSite` con `inLanguage: es-AR` |
| Planeá tu visita · description | Todo lo que necesitas saber para tu primer domingo en CCVida: horarios, cómo llegar a Camarones 2201 y qué esperar. | Todo lo que necesitás saber para tu primer domingo en CCVida Capital, iglesia cristiana evangélica en La Paternal, CABA: horarios, cómo llegar a Camarones 2201 y qué esperar. |
| Nosotros · description | Somos una iglesia cristiana evangélica en Buenos Aires: … | Somos una iglesia cristiana evangélica en La Paternal, CABA (Buenos Aires): … |
| En vivo · description | Mira la reunión en vivo cada domingo a las 11 h y el archivo de prédicas por serie. | Mirá en vivo la reunión de cada domingo a las 11 h de CCVida Capital, iglesia cristiana evangélica en La Paternal, CABA, y el archivo de prédicas por serie. |
| Eventos · description | … todo lo que viene en CCVida Capital. | … todo lo que viene en CCVida Capital, iglesia cristiana evangélica en La Paternal, CABA. |
| Ministerios · description | …: hay un lugar para cada etapa de la vida. | …: hay un lugar para cada etapa de la vida en CCVida Capital, La Paternal, CABA. |
| Pro Templo · description | Suma tu voucher y mira cómo sube la pared… | Sumá tu voucher y mirá cómo sube la pared… |
| Evento · JSON-LD | sin idioma | `inLanguage: es-AR` |
| Todas · `<head>` | `twitter:card` solo | + `twitter:title`, `twitter:description`, `twitter:image` |
| `/llms.txt` | lema, bajada y datos | + línea "Iglesia cristiana evangélica en La Paternal, CABA (Buenos Aires)." después del lema; link "Visitanos" |

Ya estaban bien: `<html lang="es-AR">` y `og:locale es_AR`. El sitemap no tiene textos.
`/llms.txt` se arma en cada pedido con el contenido publicado de la API (cache de 20 s),
así que toma el voseo de la base apenas se guarda. No existe `llms-full.txt`.

El barrio "La Paternal" queda escrito en `apps/web/src/lib/ubicacion.ts` porque en el
panel el campo "barrio" dice solo "CABA".

### Datos que faltan para el SEO local (no se inventaron)

- **Código postal** de Camarones 2201: no está en el repo ni en el contenido.
- **Coordenadas (lat/long)**: no están. Con el link de Google Maps cargado en el panel
  (`mapaUrl`, hoy vacío) el JSON-LD lo usa en `hasMap`; si no, usa la búsqueda de la dirección.
- **Horario**: el JSON-LD y el texto dicen "Domingos 10 h" (compartir), pero En vivo y la
  cuenta regresiva dicen que la transmisión es a las 11 h (culto). Conviene confirmar cuál
  se quiere mostrar como horario de la reunión.
- **Barrio en el panel**: sugerencia, cargar "La Paternal, CABA" en el campo barrio para que
  la web muestre "Camarones 2201, La Paternal, CABA".

## 3. Pro Templo sin aportes

Cuando lo recaudado es 0 (o no hay aportes confirmados), en el inicio y en `/pro-templo`
ya no se ve "USD 0 · 0% · 0 de 100 ladrillos". Se ve:

- Inicio, fila de datos: "Pro Templo · Meta USD 10.000" (antes "0% de la meta").
- Inicio, bloque Pro Templo: "Nuestra meta · USD 10.000", la pared vacía y "Cada USD 100
  levanta un ladrillo. Sumá el tuyo y ayudanos a poner el primero." + "Quiero mi voucher".
- `/pro-templo`: lo mismo, con el botón "Quiero mi voucher" que lleva al formulario; se oculta
  "En tiempo real · 0 personas ya dieron".
- La pared, para lectores de pantalla: "Pared de 100 ladrillos todavía sin levantar. La meta es USD 10.000."

Con el primer aporte confirmado, el contador vuelve a verse como antes, también en vivo
(el script que consulta la API cada 15 s cambia de un estado al otro sin recargar).

## 4. Textos en "tú" que viven en la base (contenido del panel)

Detectados el 2026-11-30 en `GET /api/contenido` al empezar:

| Campo | Texto |
|---|---|
| Textos · lema | Hay lugar para ti. |
| Textos · Cómo llegar · Accesibilidad | Si necesitas ayuda para entrar, avísanos y te esperamos. |
| Textos · FAQ visita 2 | Avísanos con el formulario y alguien te espera en la puerta… |
| Textos · FAQ visita 3 | Los registras en la entrada y los retiras al final. |
| Textos · FAQ Pro Templo 1 | Eliges el monto, lo pagas y recibes un voucher con tu número. |
| Textos · FAQ Pro Templo 2 | Si eliges transferencia, te contactamos… |
| Textos · Pastores · cita | Eres importante para nosotros y para Dios. |
| Textos · Nosotros intro | Creemos que la iglesia no es un edificio: eres tú. |
| Textos · Misión | Aquí hay lugar para ti, para tus preguntas, tu historia… |
| Ministerio Vida Kids · descripción | Aquí hay lugar para ti. |
| Ministerio Jóvenes · resumen | …donde puedes ser tú, hacer amigos… |
| Ministerio Jóvenes · descripción | Si llegas sin conocer a nadie…; No tienes que aparentar…: acá puedes ser tú. |
| Ministerio Jóvenes · actividad 4 | Para sumarte, escríbenos a @ccvidacaba en Instagram |
| Ministerio Mujeres · resumen | Un espacio seguro para ser tú misma… |
| Ministerio Mujeres · descripción | Aquí hay lugar para ti, tal como eres… |

Al volver a consultar al final del trabajo, todos esos ya estaban en voseo. Solo quedan
títulos de prédicas en imperativo con "tú" ("Elige restaurar", y su texto alternativo):
son el nombre de la prédica tal como se predicó, así que se sugiere dejarlos.

## Verificación

- `npm test`: API 76/76, web 6/6 (nuevo `pared.test.ts`).
- `astro check`: 0 errores. `astro build`: completo.
- Navegador, contra `https://api.ccvidacapital.org` (solo lectura, hoy USD 0): inicio y
  `/pro-templo` con el estado sin aportes; con `PUBLIC_DEMO=true` (USD 3.240) el contador
  se ve como antes. "USD 10.000" entra en una línea a 390 px.
