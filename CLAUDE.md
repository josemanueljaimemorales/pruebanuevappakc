# App GAV AKC — guía para Claude

App web (HTML/JS sin build) del programa de Gimnasia Artística Varonil de Águilas de Kids Center (AKC).
Se publica con GitHub Pages desde la rama `main`. Usuario: Manu (José Manuel Jaime Morales), entrenador principal. Responder en español, claro y sin relleno.

## Repos
- `pruebanuevappakc` = **app de prueba**. Todo cambio nuevo se hace y se prueba aquí primero.
- **App oficial = aguilaskc.net** (`Kids-Center-Gimnasia/AguilasKC`, `gav/app/`; Manu, 22-dic-2026). Tiene su propio proyecto de Claude: desde aquí no se toca. "Pásalo a la oficial" = llevarlo a aguilaskc.net desde ese proyecto, con sus reglas.
- `GAV-APP-AKC` = **app oficial anterior**, ya no lo es. No modificarla sin que Manu lo pida: usa los datos reales de Firebase y Fuerza Diego toma de ahí su logo. Donde esta guía dice "la oficial" con pasos de `GAV-APP-AKC` (`SUFIJO_FIREBASE`, commit 6ee5541), son de esa app anterior.
- Al pasar a la oficial: copiar los cambios y poner `SUFIJO_FIREBASE = ""` en `cliente/fuentes.js`.
- Antes de pasar a la oficial, comparar la oficial actual contra el commit "base: espejo de GAV-APP-AKC" (6ee5541): si cambió algo allá (p. ej. `modulos/mvp/app.js` con fotos en `foto1`/`foto2`), integrarlo, no sobrescribirlo. Nunca copiar archivos de prueba encima sin revisar.

## Prioridades de los repos (Manu, 22-dic-2026)
- **1.ª prioridad, cada una con su propio proyecto de Claude; desde aquí no se toca nada:** aguilaskc.net (`Kids-Center-Gimnasia/AguilasKC`), `CODE-JALISCO`, `JueceoGAVMEX` y ProGymnastics (`ProGymnastics-mx/progymnastics-mx.github.io`).
- **Funcionales y prioritarias, modificar con cuidado:** `APPBKA`, `ESGILA`, `Demo-GAMEX` y `FuerzaDiego`. Solo lo que Manu pida, probado antes, y avisarle antes de publicar.
- **Pasados, solo como base para copiar a un repo nuevo (no modificar el original):** `AKC_PRO_MASTER`, `FUERZAFIG`, `Basicos_AKC`, `Sistemas-AKC`, `TRABAJOGAVAKC`, `RutinasAKC`, `BASICOSBKA`, `Prueba-invitaci-n` y estos cuatro, que sí afectan a apps en uso:
  - `AKC-CON-REPORTE`: mismos registros de Fuerza que aguilaskc.net, APPBKA y ESGILA.
  - `NormativosAKC`: mismos datos de Normativos que aguilaskc.net.
  - `Cargas-sistemas-y-fuerzas`: mismos datos de cargas que APPBKA y ESGILA.
  - `Jueceofemenil`: CODE-JALISCO y Demo-GAMEX abren desde ahí el PDF del Código FIG femenil; no moverlo ni hacer privado el repo.
  - Al copiar uno de los tres primeros, ponerle otra base de datos antes de abrirlo.

## Estructura
- `index.html` + `script.js`: menú principal; cada módulo vive en `modulos/<nombre>/`. Menú en **tarjetas tipo app** (Manu, 26-oct-2026; `menu-tarjetas.css`, aparte porque `style.css` tiene bloques `@media` sin cerrar): ícono grande y frase corta para niños; `menu-vistas.js` pone un adelanto en algunas tarjetas (MVP: sus dos fotos, a todo lo ancho), leído de Firebase por su API pública y guardado en el celular; Gimnasia en redes lleva los logos de Instagram, TikTok y YouTube (SVG en `index.html`; Manu no quiso la imagen de un video). Al pasarlo a la oficial, poner `SUFIJO = ""` en `menu-vistas.js`.
- Módulos: basicos, calendario, cargas, fuerza, fuerzafig, gav-training, mvp, normativos, plan-anual, reportes (asistencia, estadisticas), rutinas (app.js = vista de atletas, editor.html/editor.js = editor protegido), sistemas, fuentes (diagnóstico), respaldo, redes ("Gimnasia en redes", Manu 24-oct-2026, solo en la app de prueba por ahora: perfiles de gimnasia varonil que se ven directo al abrir, dentro de la app, con el visor oficial de cada red (Instagram `/<usuario>/embed/`: perfil y últimas publicaciones; TikTok `/embed/@<usuario>`: perfil y videos; YouTube queda como enlace porque su visor necesita el id del canal), sin lista de nombres. Al abrir sale la pestaña **Videos**: un video grande a la vez y se desliza para el siguiente, como TikTok o Reels (Manu, 25-oct-2026); se agregan con «+ Video» pegando el enlace de un video de Instagram (reel/post → `/p/<código>/embed/`), TikTok (`/embed/v2/<id>`; enlaces cortos vm.tiktok.com con su oEmbed) o YouTube (`/embed/<id>`), en `redesAKC/estado`.videos, lo más nuevo primero; solo el video visible y sus vecinos cargan su reproductor. **Videos automáticos** (Manu, 25-oct-2026: directo, 2 veces al día): `.github/workflows/redes-videos.yml` corre `scripts/redes_videos.py` a las 7:00 y 19:00 de CDMX; lee los perfiles, toma los videos más recientes (Instagram `/<usuario>/embed/`, solo reels; TikTok `/embed/@<usuario>`, el id más alto es el más nuevo; YouTube, RSS del canal) y agrega hasta 2 nuevos por perfil al principio de `videos` (`auto: true`, `perfil`); todo lo revisado queda en `videosVistos`, así lo que Manu quite no vuelve. Colección por variable `COLECCION` (prueba: `redesAKC_prueba`). Depende de páginas públicas de Instagram y TikTok: si cambian, deja de traer videos sin romper la app. **Pantalla completa y solos** (Manu, 25-oct-2026): la misma tarea guarda en cada video de Instagram y TikTok la dirección de su archivo (`mp4`, `imagen`, `renovado`; Instagram `/p/<código>/embed/captioned/` → video_url, TikTok `/embed/v2/<id>` → `"video":{"urls"` —su `playUrl` es la canción—; las publicaciones de fotos se marcan `foto` y no se muestran; cada archivo se prueba sin galletas y si responde 403 queda sin archivo hasta la siguiente vuelta); vencen en ~1 día y se renuevan en cada vuelta. La app los pone en un `<video>` propio a pantalla completa que arranca solo (sin sonido; 🔇/🔊 lo activa para todos), pausa al pasar y precarga el siguiente; los automáticos sin archivo no se muestran (Instagram no deja ver algunos fuera de su app y su reproductor dice «enlace dañado») y la app guarda la lista completa de la nube para no borrarlos; si un archivo falla, aviso con enlace al original. **Datos móviles** (Manu, 25-oct-2026: lento con datos): la tarea guarda el `peso` de cada archivo; la app carga primero solo el video visible y, cuando ya se reproduce, el siguiente; botón «Ahorro de datos» (se prende solo si el navegador avisa datos móviles o ahorro de datos; el iPhone no avisa; se recuerda en el equipo): oculta los de más de 12 MB y del siguiente solo precarga el inicio. Orden al azar cada vez que se abre, sin dos seguidos de la misma persona (Instagram y TikTok de la misma persona cuentan como uno, por su nombre en Perfiles); lo recién agregado a mano sale primero. La pestaña **Perfiles** es la vista de perfiles; se agregan pegando el enlace del perfil o @usuario y el nombre se pone solo —TikTok: el nombre real con su oEmbed; Instagram y YouTube: armado con el usuario, editable—; Firebase `redesAKC/estado`.perfiles).
- `cliente/config.js` (identidad del club), `cliente/xlsx-reader.js` (lector XLSX propio), `cliente/fuentes.js` (fuentes de datos).
- **Trabajo en desarrollo del atleta** (antes "Training"; carpeta `modulos/gav-training/`): el trabajo de cada atleta sale de Normativos (Excel + nube, con `cliente/normativos-datos.js`): por aparato y bloque, todo lo No adquirido y En proceso y los 2 primeros en Proyección; lo Consolidado no se trabaja. Palomear = el entrenador confirma que el atleta lo CONSOLIDÓ: se marca Consolidado en Normativos (nube, transacción) y entra el siguiente en Proyección. "Agregar elemento" guarda trabajo extra por atleta y aparato en `trainingAKC/estado` (`extras[<nombre normalizado>]`), sin tocar la tabla de Normativos. Tocar la etiqueta "No adquirido" permite pasarlo a "En proceso" (también en Normativos). Si "Agregar elemento" recibe uno que está en Normativos (sugerencias al escribir), avisa y lo acomoda en su bloque aunque pase de los 2 en Proyección (entrada con `key` en `extras`); si ya está Consolidado o ya está en la lista, solo avisa. Tras guardar, la lista se actualiza al momento (no espera a la nube). Consolidar, cambiar estado, agregar y quitar piden la contraseña de entrenador (la misma del editor de rutinas y el calendario); todo se sincroniza entre equipos con onSnapshot. `trabajo_gav.xlsx` da apodo (NOMBRE), NIVEL, GRUPO, la columna NORMATIVOS (nombre oficial) y NOMBRE COMPLETO (lo que se muestra; filas en orden de grupo); sus columnas de aparatos ya no se usan. Grupos (Manu, 21-oct-2026): GAV 3, GAV 4, GAV 5, GAV 6, GAV 9, GAV FIG y GAV FIG ELITE.

## Datos
- **Excel desde Google Drive**: `cliente/fuentes.js` intercepta `fetch` de los Excel y los busca **por nombre** en la carpeta "Utilidades App" (`CARPETA_DRIVE`, compartida con enlace); si no puede listarla usa los IDs fijos de `ARCHIVOS_DRIVE`, y si Drive falla, la copia del repo. Para cambiar un Excel basta subir a esa carpeta un archivo con el mismo nombre; no hace falta subirlo al repo. Las dos apps (prueba y oficial) buscan por nombre desde el 15-oct-2026.
- **MACRO por ciclo**: se llama `MACRO_AA_BB.xlsx` (26_27, 27_28…). Cuando la app pide el MACRO, `fuentes.js` usa el de ciclo más nuevo que haya en "Utilidades App". Plan Anual y Calendario deducen el año de inicio con la fila de días de la semana (no hay año fijo). La copia del repo (`modulos/plan-anual/MACRO_26_27.xlsx`) es solo respaldo si falla Drive.
- Reglas de la carpeta "Utilidades App":
  - Nombre exacto (mayúsculas, espacios, extensión); si se renombra, la app no ve la versión nueva.
  - Con dos archivos del mismo nombre gana el modificado más recientemente; dejar uno solo por nombre.
  - Debe seguir compartida "Cualquier persona con el enlace: lector".
  - Nada privado ahí (todo es público con el enlace). Respaldos y datos personales van en "Respaldos AKC (privado)".
  - Los IDs de `ARCHIVOS_DRIVE` son solo respaldo; "NORMATIVOS_AKC (anterior - usa la oficial).xlsx" ya no lo usa ninguna app.
- El conector de Drive puede leer, mover, renombrar y crear archivos, pero no reemplazar el contenido de uno existente. Para actualizar un Excel, Claude crea uno nuevo con el mismo nombre en "Utilidades App" (gana el más reciente), mueve el anterior a "Respaldos AKC (privado)" y verifica descargándolo que sea idéntico y público. Solo después de que el código que lo lee esté en las dos apps. Solo caben archivos chicos (~10 KB, como ASIGNACION); el MACRO (36 KB aun sin las filas vacías de Hoja1) es demasiado grande: lo sube Manu con "Administrar versiones → Subir nueva versión" (o "Reemplazar archivo existente") y Claude verifica descargándolo y mueve a respaldos el duplicado si quedó uno.
- **Firebase** (proyecto `akc-con-reporte`, SDK compat 9.6.10). Colecciones: normativosAKC, rutinasAKC, calendarioAKC, mvpAKC, cargasAKC, trainingAKC (doc `estado`) y registros (Fuerza).
- En la app de prueba `SUFIJO_FIREBASE = "_prueba"`: todo se guarda en `<coleccion>_prueba`, nunca en los datos reales. `modulos/respaldo/` descarga un JSON de los datos reales y tiene un botón para copiarlos a modo prueba.
- Normativos une Excel + nube por aparato+clasificación+elemento (no por fila); la nube manda y nunca se borran avances.

## Reglas de trabajo (de Manu)
- **Autorización permanente en la app de prueba** (Manu, 22-dic-2026): en `pruebanuevappakc` y sus datos `_prueba`, Claude puede editar, subir, abrir PR, hacer el merge y revertir lo que Manu pida sin volver a pedirle permiso (Manu no lo hace a mano). Al terminar, avisar qué se hizo y cómo se deshace. Siempre pedir permiso antes de:
  1. Borrar datos reales (colecciones de Firebase sin `_prueba`, archivos de Drive, respaldos).
  2. Cambiar DNS en Cloudflare.
  3. Tocar la app oficial (aguilaskc.net) o la anterior (`GAV-APP-AKC`).
- La autorización permanente es solo de este repo; en los demás, ver «Prioridades de los repos».
- Cambiar solo lo que se pide; no rehacer ni "mejorar" otras partes; no romper funciones existentes. Si algo falla repetidamente, volver a la última versión funcional.
- **No modificar el editor de rutinas** (`modulos/rutinas/editor.*`) salvo que Manu lo pida explícitamente.
- Distinguir lo hecho, lo probado y lo verificado; no afirmar que algo funciona sin probarlo.
- Probar pantalla y también PDF/impresión (fondo blanco, sin etiquetas de prueba), navegación sin botones duplicados y cálculos con casos límite (no multiplicar porcentajes por 100 dos veces).
- No exponer contraseñas ni tokens en texto visible ni en el repo.
- **La app de prueba no tiene contraseñas** (Manu, 22-oct-2026: solo él entra): editor de rutinas, calendario, Normativos (menú), MVP, Carga semanal y Trabajo en desarrollo abren directo. Es solo de prueba: al pasar cambios a la oficial, conservar allá sus contraseñas (no copiar `script.js`, `cargas/app.js`, `mvp/app.js`, `calendario/calendario.js`, `gav-training/app.js` ni `rutinas/editor.js` sin volver a poner su revisión de contraseña).
- aguilaskc.net (`Kids-Center-Gimnasia/AguilasKC`, `gav/app/`) ya no pide contraseñas de la app a coaches, ADMIN ni OWNER (Manu, 21-oct-2026): ya entraron con su usuario. Cuando un cambio en prueba u oficial agregue o cambie una contraseña (o se vaya a pasar a aguilaskc.net algo que la pida), preguntar a Manu si en aguilaskc.net se mantiene la línea de no pedir contraseñas.
- Gimnasia varonil: sin figuras femeninas; imágenes/videos reales, no generados por IA.

## MACRO y ASIGNACION DE COMPETENCIAS (convenciones para editarlos)
- Los edita Claude con openpyxl a partir de la versión vigente en Drive (descargarla y comparar antes); conservar formato, colores, celdas combinadas y área de impresión; revisar la impresión (PDF) y probar Plan Anual y Calendario con los archivos nuevos antes de entregarlos.
- MACRO, hoja "macro gral": fila 9 = unidad por día (CH choque, O ordinaria, R recuperación, D descanso, C competencia, E evento, V vacaciones; confirmado por Manu), fila 10 = descripción. Competencia = unidad C + descripción en rojo; evento = unidad E.
- Dos cosas el mismo día: descripción "A / B" y unidad "C/E" (misma cantidad y orden). P. ej. "COPA PANAMERICANA GUATEMALA 26 / CAMPAMENTO…".
- Descanso solo para algunos: "DESCANSO PARA PARTICIPANTES DE <competencia>"; la app no lista nombres de descansos.
- ASIGNACION: una columna por competencia o evento, en orden de fecha; fila 1 = nombre **idéntico** al del MACRO, fila 2 = "SEDE\n<lugar>"; valores SI / NO (podría ir pero no va) / No aplica (no le corresponde por nivel o categoría); PARTICIPACION = COUNTIF(SI)/número de SI de la fila. Los eventos (campamentos) se ligan solo por nombre exacto.
- Patrones del ciclo 26-27: copas para todos los niveles (Pablo Mares, FIG, solo va a Mikulak, selectivos, Estatal y Nacional); Copa CDI solo niveles 3–8; selectivos nacionales solo 9, 10 y FIG; Estatal GUEM y Nacional FMG desde nivel 4; Juegos CONADE / Olimpiada Nacional depende de la categoría por edad, no del nivel (preguntar a Manu quién entra).

- La app para crear macrociclos nuevos vive en el repo `AKC_PRO_MASTER` (https://josemanueljaimemorales.github.io/AKC_PRO_MASTER/); sus criterios están en su CLAUDE.md.

## Rutinas (criterios de Manu)
- N7 y N8 usan la estructura de rutinas USAG; elementos del mismo cuadro del Código dan valor cada uno sin contar como repetición.
- En el Excel de rutinas "CONECTADO A" al final de un elemento = conexión con el de la siguiente línea; "A CAMBIO DE TOMA" = cambio de toma que no suma valor.
- Agregar elemento (editor): busca mientras se escribe por apodo (los aprendidos, los del Excel y los usados en las rutinas de todos los atletas, también sin espacios: "wug" → Wu Guonian), por la descripción del Código en español e inglés y por ID; si no encuentra, corrige errores de letra ("tipelt" → Tippelt). Tarjetas grandes con nombre, valor, ID y descripción. Al elegir se coloca el nombre correcto (apodo, el más usado, epónimo del Código o descripción), no lo escrito, y se abre su edición; al reemplazar el elemento del Código se conserva el nombre salvo que se elija por apodo.
- **Agregar elemento por grupo** (Manu, 18-dic-2026; mismo código en el editor GAV de prueba, aguilaskc.net, jueces, CODE, ProGymnastics y Beca): además de «🔎 Buscar», la pestaña «📚 Por grupo» muestra los grupos del aparato y, al elegir uno, sus elementos en el orden del Código con filtro por valor (A, B, C…); mismas reglas que la búsqueda (sin casillas vacías, flops solo en N9–FIG, arzón N8 con su tabla y juveniles en N7 y N8). Al tocar uno se agrega igual que desde la búsqueda. La pestaña elegida se recuerda en el equipo (`editor_agregar_modo`).
- Nombres de Manu por aparato (buscador del editor, `nombresAparato`): en **arzón** "círculo" = molino (círculo en arzones = molino en arzones, en la orilla, transversal…); en **fija** los molinos atrás se llaman **gigante** ("gigante" = molino atrás; los molinos adelante siguen siendo molinos) y sin apodo se colocan como "Gigante …".
- Obligatorios: rutina oficial por nivel en `modulos/rutinas/obligatorios.json`; palomeos por atleta en la nube (`obligatorios.atletas[nombre].m`). ✓ realiza, ↺ reemplazado por BE, ✗ no realiza.

## Atletas: el mismo atleta en cada módulo (confirmado por Manu, 21-oct-2026)
- Nombre oficial = el de Normativos (fila 1 de la hoja NORMATIVOS, padrón que también usa Fuerza). "—" = no aparece.
- Columnas: Normativos | Training (trabajo_gav.xlsx) | Rutinas | MVP | Asignación | Estadística.
- Diego Jaime | Diego | DIEGO J | — | Diego Jaime | DIEGO JAIME
- Ricardo Jimenez | Richie | RICHIE | — | Ricardo Jiménez | RICHIE
- Alonso Ahedo | Alonso | ALONSO | Alonso Ahedo | Alonso Ahedo | ALONSO
- Mikel Larrinua | Mikel | MIKEL | Mikel Larrinua | Mikel Larrinua | MIKEL
- Diego Rodriguez | Champi | CHAMPI | Diego Champi Rodríguez | Diego Rodríguez | DIEGO RODRIGUEZ
- Isaac Martinez | Isaac (GAV FIG) | ISAAC | Isaac Martínez | Isaac Martínez | ISAAC MARTINEZ
- Diego Vela | Vela | VELA | Diego Vela | Diego Vela | DIEGO VELA
- Yerik Guerra | Yerik | YERIK | — | Yerik Guerra | YERIK
- Fernando Talavera | Fer | FER | Fer Talavera | Fernando Talavera | FER
- Diego Chavez | Chavez | CHAVEZ | Diego Chávez | Diego Chávez | DIEGO CHAVEZ
- Mario Bisteni | Mario | MARIO | Mario Bisteni | Mario Bisteni | MARIO
- Maximiliano Diaz | Max | MAX | Max Diaz | Maximiliano Díaz | MAX DIAZ
- Santiago Sigler | Santi Lee | SANTI LEE | Santi Sigler | Santiago Sigler | SANTI SIGLER
- Nicolas Capitanacci | Nico Capi | NICO CAPI | Nico Capitanachi | Nicolás Capitanacci | NICO CAPITANACCI  (nombre completo: Nicolás Capitanachi Vicentín)
- Bruno Jacobo | Brunito | — | Bruno Jacobo | Bruno Jacobo | BRUNO JACOBO
- Santi Camacho | Santi power | — | Santiago Camacho | Santiago Camacho | SANTI CAMACHO
- Leo Camacho | Leito | — | Leonardo Camacho | Leonardo Camacho | LEO CAMACHO
- Nico Flores | Nico flores | — | Nicolás Flores | Nicolás Flores | NICO FLORES
- Carlos Aznar | Charly | — | Charlie Aznar | Carlos Aznar | CHARLY
- Emi Gonzalez | Emi | — | Emiliano González | Emiliano González | EMI GONZALEZ
- David Rangel | David | — | David Rangel | David Rangel | DAVID
- Diego Cuevas | Cuevas | — | Diego Cuevas | Diego Cuevas | DIEGO CUEVAS
- Jose Ma Robles | Chema | — | Chema Robles | José María Robles | CHEMA
- Mauro Regand | Mauro | — | Mauro Regand | Mauro Regand | MAURO
- Bruno Baez | Bruno Baez | — | Bruno Báez | Bruno Báez | BRUNO BAEZ
- Brittan Akim | Brittan | — | Brittan Akim | Brittán Robles | BRITTAN  (nombre completo: Brittan Akin Robles)
- Alfredo Jacobo | Alfred | — | Alfredo Jacobo | Alfredo Jacobo | ALFRED
- Erik Lopez | Erik (GAV 6) | — | Eric López | Erik Lopez | —  (niño nuevo)
- Leo Lazaro | Leo Lazaro | — | Leonardo García Lázaro | Leonardo Garcia Lazaro | —
- Isaac Rangel (GAV 4) | Isaac Rangel | — | Isaac Rangel | Isaac Rangel | —  (el otro "Isaac" de Training, GAV FIG, es Isaac Martinez)
- "Pato" ya no está en el equipo (se quitó de Training).
- Joan: niño nuevo de un grupo nuevo (GAV 3, nivel 3; ya en MVP, Normativos —todo en Proyección— y Training). No va en Asignación: todavía no compite.
- Pablo Mares: no entrena al 100% en AKC; se queda solo en Asignación (y su historial en Estadística como PABLO). No agregarlo a Normativos ni a otros módulos.
- Angel Babun y Felix Mogollon (registros de Fuerza) son de ESGILA, no de AKC: no mezclarlos con los atletas de AKC.
