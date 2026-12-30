# tofe-css

Librería de estilos en Sass de Book Riders (`project-bookriders`), Dumasoft (`project-dumasoft`) y HISPT (`project-hispt`).
Reúne lo que comparten los tres y lo que es propio de cada uno.

Los archivos importantes son los `.sass`. Los `.css` se generan a partir de ellos y no se editan a mano.

## Estructura

```
sass/
├── tofe/          Común de la web
├── admin/         Común del admin de Django
└── projects/      Lo propio de cada proyecto y los archivos que se compilan
    ├── bookriders/
    ├── dumasoft/
    └── hispt/
docs/              Catálogo de elementos
```

Dentro de `tofe`, `admin` y cada proyecto, los archivos se reparten en estas carpetas, de lo más general a lo más
concreto. Cada una tiene solo las que necesita.

| Carpeta | Qué va dentro | Ejemplo |
|---|---|---|
| `settings` | Variables: medidas, colores y fuentes del tema | `_theme`, `_variables` |
| `tools` | Mixins | `_mixins` |
| `generic` | Etiquetas sin clase, colores comunes y fuentes | `_normalize`, `_typography` |
| `objects` | Estructura y contenedores | `_container` |
| `atoms` | La pieza más pequeña | `_btn`, `_badge` |
| `molecules` | Varias piezas que forman una unidad | `_message`, `_pagination` |
| `organisms` | Bloques completos de una página | `_menu`, `_footer` |
| `utilities` | Clases de ayuda | `_space`, `_text` |

Los proyectos tienen además `admin`, con su diseño del admin de Django, y Dumasoft `documents`, con el de sus PDF.

Los archivos que empiezan por `_` son partes: no se compilan solos, los carga un archivo principal con `@use`.

## Archivos que se compilan

Están en la raíz de cada carpeta de `sass/projects/`.

| Archivo | Para qué | Proyectos |
|---|---|---|
| `tofe.sass` | La web: lo común y lo propio | Los tres |
| `admin.sass` | El admin de Django | Los tres |
| `<proyecto>.sass` | Tema, fuentes y estilos propios del proyecto | Los tres |
| `login.sass` | Acceso y registro | bookriders |
| `document_budget_v2.sass`, `rental.sass` | Documentos PDF | dumasoft |

El orden de los `@use` importa: entre dos reglas con la misma fuerza gana la última. También importa el orden en que
cada proyecto carga sus CSS:

- **bookriders y dumasoft:** `<proyecto>.css`, `tofe.css` y, en el admin, `admin.css`.
- **hispt:** `tofe.css`, `hispt.css` y, en el admin, `admin.css`.

Por eso, en bookriders y dumasoft, lo que escribas en `<proyecto>.sass` lo puede pisar `tofe.css`.

## Compilar

Hace falta [Dart Sass](https://sass-lang.com/install/). Desde la raíz de `tofe-css`:

```bash
sass --style=compressed sass/projects:sass/projects
```

Para que se recompile al guardar, añade `--watch`:

```bash
sass --watch --style=compressed sass/projects:sass/projects
```

`tofe.css` no se guarda en git: después de clonar el repositorio hay que compilar.

## Llevar los cambios a un proyecto

```
.sass  →  .css  →  generate_assets.sh  →  recursos/style del proyecto  →  webpack  →  dist
```

`generate_assets.sh` está en cada proyecto. Copia los CSS ya compilados (`tofe.css` pasa a llamarse `tofe2.css`) y ejecuta
`pnpm run build`. Los proyectos tienen que estar en la misma carpeta que `tofe-css`:

```
Dumasoft/
├── tofe-css/
├── project-bookriders/
├── project-dumasoft/
└── project-hispt/
```

Desde la carpeta del proyecto, después de compilar:

```bash
bash generate_assets.sh
```

Webpack pone en el nombre de cada archivo un código que cambia con su contenido. Este comando actualiza las plantillas con
los nombres nuevos (con el entorno de Python del proyecto activado):

```bash
make generate_assets
```

Si añades un archivo que se compila, añádelo también al `generate_assets.sh` de su proyecto.

## Dónde pongo un estilo

1. **¿Lo usa un solo proyecto?** En `sass/projects/<proyecto>/`, en la carpeta que le toque.
2. **¿Lo usan varios?** En `sass/tofe/`, o en `sass/admin/` si es del admin.
3. **¿Es común pero un proyecto lo cambia?** Lo común en `sass/tofe/` y solo la diferencia en el proyecto, en un archivo con
   el mismo nombre. Se carga con un alias para que no choquen:

   ```sass
   @use '../../tofe/organisms/footer'
   @use 'organisms/footer' as bookriders-footer
   ```

Después, añade su `@use` al archivo principal de cada proyecto que lo necesite. Si no está ahí, no llega al CSS.

Antes de quitar algo de `sass/tofe/` o `sass/admin/`, búscalo en los tres proyectos y en `clementina-js`, que también
crea HTML con estas clases.

## Colores y fuentes

- El tema de cada proyecto está en `sass/projects/<proyecto>/settings/_theme.sass`. El modo oscuro solo declara lo que cambia.
- Algunas variables solo existen en oscuro, como `--surface` (fondo de las tarjetas) o `--text-strong` (títulos). Se usan con
  el color claro de reserva: `background: var(--surface, white)`. Así el modo claro no depende de ellas.
- Lo que es igual en todos los temas oscuros está en el mixin `dark-base`, en `sass/tofe/tools/_mixins.sass`.
- Los colores comunes a los tres están en `sass/tofe/generic/_color.sass`.
- Cada proyecto declara solo las fuentes que tiene en su carpeta `recursos/fonts`.

En los estilos se usan como variables: `var(--principal-color)`, `var(--regular-font)`. Un tema solo tiene las variables que
usa su proyecto: si un proyecto empieza a cargar un elemento común, comprueba que su tema define las que ese elemento pide.

## Catálogo de elementos

Abre `docs/index.html` en el navegador. Enseña los elementos de cada proyecto con su CSS compilado, en claro y oscuro y en
escritorio y móvil, con el HTML para copiar y los archivos Sass de los que sale cada uno.

Las fuentes, los iconos y algunas imágenes se leen de los proyectos, así que tienen que estar en la misma carpeta.

### Publicarlo

GitHub Pages publica la carpeta `docs/` de la rama `master` en https://dumasoft.github.io/tofe-css/. Como solo ve esa carpeta,
los CSS, las fuentes y las imágenes se copian antes a `docs/publicado/`:

```bash
./generate_docs.sh
```

Ejecútalo cuando cambies un estilo y sube lo que genere. `docs/publicado/` no se edita a mano.

El repositorio es público, así que ahí no va Font Awesome Pro: el catálogo publicado usa la versión gratuita, de
`docs/fontawesome/`, y algún icono se ve distinto. Si un ejemplo usa un icono que solo existe en Pro, ponle uno parecido en
`docs/fontawesome/css/catalogo.css`. Antes de añadir una fuente, comprueba que su licencia permite publicarla y apúntala en
`docs/FUENTES.md`.

### Añadir un elemento

Los ejemplos están en `docs/elementos/`: `comunes.js` para los compartidos y un archivo por proyecto. Para añadir uno:

```js
{
    id: 'badge',                          // único dentro de cada proyecto
    nombre: 'Insignias',
    grupo: 'Átomos',                      // uno de los grupos de docs/catalogo/proyectos.js
    en: ['bookriders', 'dumasoft'],       // proyectos que lo cargan
    sass: ['tofe/atoms/_badge'],          // «propio/» equivale a projects/<proyecto>/
    html: `<span class="badge--book green">Publicado</span>`
}
```

Estos campos son opcionales:

| Campo | Para qué |
|---|---|
| `nota` | Una explicación corta bajo el nombre |
| `ctx` | `'admin'` o `'login'` si no es de la web |
| `css` | Hojas de Django que necesita, de `docs/django/` (por ejemplo `['forms']`) |
| `clase` | Clase del `body`, por ejemplo `'change-form'` |
| `alto` | Alto fijo en píxeles, para menús y ventanas que se despliegan |
| `suelto` | `true` para quitar el margen, en cabeceras y pies |
| `fila`, `columna` | `true` para separar varios elementos en fila o en columna |

`docs/django/` es una copia del CSS del admin de Django 6.1.4 y de select2. Solo la usa el catálogo.
