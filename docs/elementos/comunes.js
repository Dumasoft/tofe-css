// Elementos compartidos: su Sass está en sass/tofe o sass/admin. `en` dice qué proyectos los cargan.
CATALOGO.elementos.push(
{
    id: 'botones', nombre: 'Botones', grupo: 'Átomos', en: ['bookriders', 'dumasoft'],
    sass: ['tofe/atoms/_btn'],
    nota: 'Siempre <code>btn</code>, más un color, más <code>btn--book</code> para el tamaño habitual.',
    html: `
<a href="#" class="btn btn--primary btn--book">Guardar cambios</a>
<a href="#" class="btn btn--secondary btn--book">Buscar</a>
<a href="#" class="btn btn--gray btn--book">Cancelar</a>
<a href="#" class="btn btn--blue btn--book">Más información</a>
<a href="#" class="btn btn--danger btn--book">Eliminar</a>`,
    fila: true
},
{
    id: 'botones-forma', nombre: 'Botones: forma e icono', grupo: 'Átomos', en: ['bookriders', 'dumasoft'],
    sass: ['tofe/atoms/_btn'],
    nota: '<code>rounded</code> redondea el botón y <code>full</code> lo lleva a todo el ancho.',
    html: `
<button type="button" class="btn btn--primary btn--book rounded">Prueba gratis</button>
<button type="button" class="btn btn--primary btn--book"><i class="fa-solid fa-key"></i>&nbsp;Cambiar contraseña</button>
<button type="button" class="btn btn--primary btn--book rounded full">Mejorar plan</button>`,
    fila: true
},
{
    id: 'badge', nombre: 'Insignias', grupo: 'Átomos', en: ['bookriders', 'dumasoft'],
    sass: ['tofe/atoms/_badge'],
    html: `
<span class="badge--book gray">Borrador</span>
<span class="badge--book yellow">Pendiente de revisión</span>
<span class="badge--book green">Publicado</span>
<span class="badge--book blue">Prestado</span>
<span class="badge--book red">Rechazado</span>`,
    fila: true
},
{
    id: 'loading', nombre: 'Cargando', grupo: 'Átomos', en: ['bookriders', 'dumasoft'],
    sass: ['tofe/atoms/_loading'],
    nota: 'Lo añade <code>clementina-js</code> mientras envía el formulario de contacto.',
    html: `<div class="loading"></div>`
},
{
    id: 'tipografia', nombre: 'Títulos y texto', grupo: 'Base', en: ['bookriders', 'dumasoft', 'hispt'],
    sass: ['tofe/generic/_typography', 'tofe/generic/_base', 'tofe/generic/_normalize'],
    nota: 'Etiquetas sin clase: salen de las fuentes y los colores del tema del proyecto.',
    html: `
<h1>Título de primer nivel</h1>
<h2>Título de segundo nivel</h2>
<h3>Título de tercer nivel</h3>
<p>Un párrafo con <b>texto en negrita</b> y <a href="#">un enlace</a> dentro.</p>`
},
{
    id: 'tabla', nombre: 'Tabla', grupo: 'Base', en: ['bookriders', 'dumasoft', 'hispt'],
    sass: ['tofe/generic/_base', 'tofe/objects/_container'],
    html: `
<table>
    <thead>
        <tr><th>Medida</th><th>Cultura</th><th>Equivalencia</th></tr>
    </thead>
    <tbody>
        <tr><td>Codo real</td><td>Egipto</td><td>52,5 cm</td></tr>
        <tr><td>Pie</td><td>Roma</td><td>29,6 cm</td></tr>
        <tr><td>Estadio</td><td>Grecia</td><td>185 m</td></tr>
    </tbody>
</table>`
},
{
    id: 'message', nombre: 'Mensajes', grupo: 'Moléculas', en: ['bookriders', 'dumasoft'],
    sass: ['tofe/molecules/_message'],
    html: `
<div class="message message--success">
    <div class="message--icon"><i class="fa-solid fa-check"></i></div>
    <div class="message--text">Los cambios se han guardado.</div>
</div>
<div class="message message--warning">
    <div class="message--icon"><i class="fa-solid fa-triangle-exclamation"></i></div>
    <div class="message--text">Falta completar algún dato.</div>
</div>
<div class="message message--error">
    <div class="message--icon"><i class="fa-solid fa-xmark"></i></div>
    <div class="message--text">No se ha podido guardar.</div>
</div>`,
    columna: true
},
{
    id: 'tags', nombre: 'Etiquetas', grupo: 'Moléculas', en: ['bookriders', 'dumasoft'],
    sass: ['tofe/molecules/_tag'],
    html: `
<div class="tags">
    <span>Historia</span>
    <span>Ensayo</span>
    <span>Edad Media</span>
</div>`
},
{
    id: 'pagination', nombre: 'Paginación de la web', grupo: 'Moléculas', en: ['bookriders', 'dumasoft'],
    sass: ['tofe/molecules/_pagination'],
    html: `
<ul class="pagination">
    <li class="page-item"><a class="page-link" href="#"><i class="fa-duotone fa-chevron-left"></i></a></li>
    <li class="page-item"><a class="page-link" href="#">1</a></li>
    <li class="page-item"><a class="page-link" href="#"><strong><u>2</u></strong></a></li>
    <li class="page-item"><a class="page-link" href="#">3</a></li>
    <li class="page-item"><a class="page-link" href="#"><i class="fa-duotone fa-chevron-right"></i></a></li>
</ul>`
},
{
    id: 'modal', nombre: 'Ventana modal', grupo: 'Organismos', en: ['bookriders', 'dumasoft'],
    sass: ['tofe/organisms/_modal'], alto: 420,
    nota: 'La crea <code>clementina-js</code>. Ancho: <code>modal--normal</code> o <code>modal--big</code>.',
    html: `
<div class="modal">
    <div class="modal--general modal--normal">
        <div class="modal--header">
            <div class="modal--title"><h1>Eliminar la nota</h1></div>
            <div class="modal--close"><a href="#" aria-label="Cerrar"><i class="fa-solid fa-xmark"></i></a></div>
        </div>
        <div class="modal--content">
            <p>La nota y sus subnotas se borrarán y no se podrán recuperar.</p>
        </div>
        <div class="modal--footer">
            <button type="button" class="btn btn--danger btn--book">Eliminar</button>
        </div>
    </div>
</div>`
},
{
    id: 'legal-page', nombre: 'Página legal', grupo: 'Organismos', en: ['bookriders'],
    sass: ['tofe/organisms/_legal-page', 'propio/organisms/_legal-page'],
    html: `
<div class="legal-page">
    <nav class="legal-page__nav" aria-label="Textos legales">
        <a href="#" aria-current="page">Privacidad</a>
        <a href="#">Aviso legal</a>
        <a href="#">Cookies</a>
    </nav>
    <article class="legal-page__card">
        <h1>Política de privacidad</h1>
        <p class="legal-page__updated">Última actualización: 1 de octubre de 2026</p>
        <h2>Qué datos guardamos</h2>
        <p>Solo los necesarios para que tu cuenta funcione.</p>
    </article>
</div>`
},
{
    id: 'admin-breadcrumb', nombre: 'Migas de pan', grupo: 'Admin', en: ['bookriders', 'dumasoft'], ctx: 'admin',
    sass: ['admin/molecules/_breadcrumb', 'tofe/molecules/_breadcrumb'],
    html: `
<nav class="book--breadcrumb">
    <a href="#">Inicio</a>
    <i class="fa-solid fa-chevron-right"></i>
    <a href="#">Biblioteca</a>
    <i class="fa-solid fa-chevron-right"></i>
    <span>Autores</span>
</nav>`
},
{
    id: 'admin-buscador', nombre: 'Buscador y botón de añadir', grupo: 'Admin', en: ['bookriders', 'dumasoft'], ctx: 'admin',
    sass: ['tofe/organisms/_library', 'tofe/molecules/_filter'], css: ['changelists'], clase: 'change-list',
    html: `
<div class="library--header">
    <form id="changelist-search" method="GET" class="filter--items">
        <label><input class="filter--input" type="text" name="q" placeholder="Buscar…"></label>
        <button class="btn btn--secondary btn--book" type="submit">Buscar</button>
    </form>
    <div class="library--add">
        <a href="#" class="btn btn--primary btn--book">Añadir autor</a>
    </div>
</div>`
},
{
    id: 'admin-filtros', nombre: 'Filtros desplegables', grupo: 'Admin', en: ['bookriders', 'dumasoft'], ctx: 'admin',
    sass: ['tofe/molecules/_filter'], css: ['changelists'], clase: 'change-list', alto: 270,
    nota: 'Son <code>&lt;details&gt;</code>: se abren sin JavaScript. <code>filter--active</code> marca el que está aplicado.',
    html: `
<div class="filter--bar">
    <details class="filter--dropdown filter--active" open>
        <summary class="filter--button">Estado: <b>Leído</b> <i class="fa-solid fa-chevron-down"></i></summary>
        <div class="filter--menu">
            <a href="#" class="filter--option">Todo</a>
            <a href="#" class="filter--option filter--selected">Leído</a>
            <a href="#" class="filter--option">Pendiente</a>
        </div>
    </details>
    <details class="filter--dropdown">
        <summary class="filter--button">Idioma <i class="fa-solid fa-chevron-down"></i></summary>
        <div class="filter--menu"><a href="#" class="filter--option filter--selected">Todo</a></div>
    </details>
    <a href="#" class="filter--clear"><i class="fa-solid fa-xmark"></i> Quitar filtros</a>
</div>`
},
{
    id: 'admin-sin-resultados', nombre: 'Listado sin resultados', grupo: 'Admin', en: ['bookriders', 'dumasoft'], ctx: 'admin',
    sass: ['tofe/molecules/_cards'], css: ['changelists'], clase: 'change-list',
    html: `
<div class="card--no-results">
    <div class="card--icon"><i class="fa-regular fa-circle-info"></i></div>
    <div class="card--text"><p>No hay nada que coincida con «Lepanto».</p></div>
</div>`
},
{
    id: 'admin-paginacion', nombre: 'Paginación del admin', grupo: 'Admin', en: ['bookriders', 'dumasoft'], ctx: 'admin',
    sass: ['admin/molecules/_pagination'], css: ['changelists'], clase: 'change-list',
    html: `
<nav class="pagination--bookriders" aria-label="Paginación">
    <a href="#" title="Página anterior"><i class="fa-sharp fa-solid fa-chevron-left"></i></a>
    <a href="#">1</a>
    <span class="actived" aria-current="page">2</span>
    <a href="#">3</a>
    <a href="#" title="Página siguiente"><i class="fa-sharp fa-solid fa-chevron-right"></i></a>
</nav>
<p class="text-right">58 registros</p>`
},
{
    id: 'admin-campos', nombre: 'Campos de formulario', grupo: 'Admin', en: ['bookriders', 'dumasoft'], ctx: 'admin',
    sass: ['tofe/organisms/_book', 'admin/organisms/_form'], css: ['forms'], clase: 'change-form',
    nota: 'Los errores van con <code>has-error</code> en el <code>book-field</code>.',
    html: `
<div class="module">
    <div class="content-admin-book admin-form">
        <div class="book-line">
            <div class="book-field">
                <label for="id_name" class="required">Nombre:</label>
                <input type="text" id="id_name" class="vTextField" value="Marguerite Yourcenar">
                <div class="help">Como aparece en la portada.</div>
            </div>
        </div>
        <div class="book-line">
            <div class="book-field has-error">
                <label for="id_email">Correo:</label>
                <input type="email" id="id_email" class="vTextField" value="correo">
                <div class="custom-error"><ul class="errorlist"><li>Escribe un correo válido.</li></ul></div>
            </div>
        </div>
        <div class="book-line">
            <div class="book-field">
                <label for="id_language">Idioma:</label>
                <select id="id_language"><option>Español</option><option>Francés</option></select>
            </div>
        </div>
        <div class="book-line">
            <div class="book-field">
                <label for="id_bio">Biografía:</label>
                <textarea id="id_bio" class="vLargeTextField" rows="4"></textarea>
            </div>
        </div>
    </div>
</div>`
},
{
    id: 'admin-aviso-error', nombre: 'Aviso de errores del formulario', grupo: 'Admin', en: ['bookriders', 'dumasoft'], ctx: 'admin',
    sass: ['tofe/organisms/_book'], css: ['forms'], clase: 'change-form',
    html: `
<div class="errornote-custom">
    <i class="fa-solid fa-circle-exclamation"></i>
    <div>
        <p class="errornote-custom__title">Hay campos que necesitan tu atención</p>
        <p class="errornote-custom__subtitle">Revisa los campos marcados y vuelve a intentarlo.</p>
    </div>
</div>`
},
{
    id: 'admin-acciones', nombre: 'Guardar y eliminar', grupo: 'Admin', en: ['bookriders', 'dumasoft'], ctx: 'admin',
    sass: ['admin/organisms/_form', 'tofe/organisms/_book', 'tofe/atoms/_btn'], css: ['forms'], clase: 'change-form',
    html: `
<div class="submit--admin" id="submit-form">
    <label class="btn btn--primary btn--book"><span>Guardar cambios</span></label>
    <a href="#" class="btn btn--book btn--danger"><span>Eliminar</span></a>
</div>`
},
{
    id: 'admin-fecha', nombre: 'Campo de fecha', grupo: 'Admin', en: ['bookriders', 'dumasoft', 'hispt'], ctx: 'admin',
    sass: ['admin/organisms/_flatpickr'], css: ['forms'], clase: 'change-form',
    nota: 'El calendario lo abre la librería flatpickr, que aquí no se carga.',
    html: `
<div class="flatpickr">
    <input type="text" class="flatpickr-time-date" value="2026-10-01">
    <a class="input-button" title="toggle" data-toggle><i class="icon-calendar fad fa-calendar-alt"></i></a>
</div>`
},
{
    id: 'permisos', nombre: 'Permisos', grupo: 'Admin', en: ['bookriders', 'dumasoft', 'hispt'], ctx: 'admin',
    sass: ['tofe/organisms/_permissions'], css: ['forms'], clase: 'change-form',
    html: `
<div class="permissions">
    <details class="permissions__app" open>
        <summary class="permissions__title">Biblioteca <span class="permissions__count">2 elegidos</span></summary>
        <table class="permissions__table">
            <thead>
                <tr><th></th><th scope="col">Ver</th><th scope="col">Añadir</th><th scope="col">Cambiar</th><th scope="col">Eliminar</th></tr>
            </thead>
            <tbody>
                <tr>
                    <th scope="row">Autor</th>
                    <td><input type="checkbox" aria-label="Ver autor" checked></td>
                    <td><input type="checkbox" aria-label="Añadir autor" checked></td>
                    <td><input type="checkbox" aria-label="Cambiar autor"></td>
                    <td><input type="checkbox" aria-label="Eliminar autor"></td>
                </tr>
            </tbody>
        </table>
    </details>
    <details class="permissions__app">
        <summary class="permissions__title">Cuentas <span class="permissions__count">0 elegidos</span></summary>
    </details>
</div>`
},
{
    id: 'texto', nombre: 'Utilidades: texto', grupo: 'Utilidades', en: ['bookriders', 'dumasoft', 'hispt'],
    sass: ['tofe/utilities/_text'],
    html: `
<p class="text-left">Alineado a la izquierda</p>
<p class="text-center">Centrado</p>
<p class="text-right">Alineado a la derecha</p>
<div class="divider--line">o continúa con</div>`
},
{
    id: 'espacio', nombre: 'Utilidades: márgenes y relleno', grupo: 'Utilidades', en: ['bookriders', 'dumasoft', 'hispt'],
    sass: ['tofe/utilities/_space'],
    nota: '<code>m</code> (margen) o <code>p</code> (relleno), el lado (<code>t</code>, <code>b</code>, <code>l</code>, <code>r</code>, o ninguno para todos) y el tamaño, del 0 al 5.',
    html: `
<p class="mb-0">Sin margen debajo</p>
<p class="mb-5">Margen debajo de 3rem</p>
<p class="pl-4">Relleno a la izquierda de 1.5rem</p>`
},
{
    id: 'admin-select2', nombre: 'Selector con búsqueda', grupo: 'Admin', en: ['bookriders', 'dumasoft', 'hispt'], ctx: 'admin',
    sass: ['admin/organisms/_select2'], css: ['forms', 'select2', 'autocomplete'], clase: 'change-form',
    nota: 'Lo genera select2 en los campos de <code>autocomplete_fields</code>: no hay que escribir este HTML.',
    html: `
<span class="select2 select2-container select2-container--admin-autocomplete" style="width: 320px">
    <span class="selection">
        <span class="select2-selection select2-selection--single" role="combobox" aria-expanded="false" tabindex="0">
            <span class="select2-selection__rendered">Marguerite Yourcenar</span>
            <span class="select2-selection__arrow" role="presentation"><b role="presentation"></b></span>
        </span>
    </span>
</span>`
}
)
