// Elementos de HISPT: casi todo su diseño es propio (sass/projects/hispt)
CATALOGO.elementos.push(
{
    id: 'header', nombre: 'Cabecera de la web', grupo: 'Organismos', en: ['hispt'], suelto: true,
    sass: ['propio/organisms/_layout'],
    nota: 'En móvil la pliega el <code>DisclosureMenu</code> de <code>clementina-js</code>.',
    html: `
<header class="hispt-header" data-menu data-menu-close-above="47.5rem">
    <div class="hispt-header__inner">
        <a href="#" class="hispt-header__logo" aria-label="HISPT, ir a la portada">{% include 'svg/logo_red.svg' %}</a>
        <nav class="hispt-header__nav" id="menu-principal" aria-label="Principal">
            <ul>
                <li><a href="#">Artículos</a></li>
                <li><a href="#">Recursos</a></li>
                <li><a href="#">Efemérides</a></li>
                <li><a href="#">Herramientas</a></li>
            </ul>
            <p class="hispt-header__claim">Publicaciones sobre los acontecimientos que hicieron la historia.</p>
        </nav>
        <a href="#" class="hispt-header__search" aria-label="Buscar recursos">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg>
        </a>
        <button type="button" class="hispt-header__toggle" data-menu-toggle aria-controls="menu-principal" aria-expanded="false">
            <span class="hispt-header__icon" aria-hidden="true"></span><span data-menu-label>Menú</span>
        </button>
    </div>
</header>`
},
{
    id: 'footer', nombre: 'Pie de página', grupo: 'Organismos', en: ['hispt'], suelto: true,
    sass: ['propio/organisms/_layout'],
    html: `
<footer class="hispt-footer">
    <div class="hispt-footer__inner">
        <div class="hispt-footer__brand">
            {% include 'svg/logo_white.svg' %}
            <p>Publicaciones sobre los acontecimientos que hicieron la historia.</p>
        </div>
        <nav class="hispt-footer__column" aria-labelledby="footer-explorar">
            <h2 id="footer-explorar">Explorar</h2>
            <ul><li><a href="#">Últimos artículos</a></li><li><a href="#">Buscador de recursos</a></li></ul>
        </nav>
        <nav class="hispt-footer__column" aria-labelledby="footer-herramientas">
            <h2 id="footer-herramientas">Herramientas</h2>
            <ul><li><a href="#">Números romanos</a></li></ul>
        </nav>
    </div>
    <div class="hispt-footer__bottom">
        <span>© 2026 HISPT</span>
        <a href="#" class="hispt-footer__duma" aria-label="Dumasoft">{% include 'svg/logo_duma.svg' %}</a>
    </div>
</footer>`
},
{
    id: 'label', nombre: 'Etiqueta de época y temas', grupo: 'Átomos', en: ['hispt'],
    sass: ['propio/generic/_base', 'propio/organisms/_home'],
    html: `
<span class="hispt-label">Edad Moderna</span>
<ul class="hispt-tags">
    <li>Batallas</li>
    <li>Mediterráneo</li>
</ul>`
},
{
    id: 'heading', nombre: 'Título de sección', grupo: 'Moléculas', en: ['hispt'],
    sass: ['propio/generic/_base'],
    html: `
<header class="hispt-heading">
    <h2 class="hispt-heading__title">Últimos artículos</h2>
    <p class="hispt-heading__meta">Publicaciones sobre acontecimientos históricos</p>
</header>`
},
{
    id: 'record', nombre: 'Ficha de datos', grupo: 'Moléculas', en: ['hispt'],
    sass: ['propio/generic/_base'],
    nota: '<code>hispt-record--compact</code> es la versión de las tarjetas.',
    html: `
<dl class="hispt-record">
    <div><dt>Fecha</dt><dd>7 de octubre de 1571</dd></div>
    <div><dt>Lugar</dt><dd>Golfo de Patras</dd></div>
    <div><dt>Lectura</dt><dd>8 min</dd></div>
</dl>`
},
{
    id: 'featured', nombre: 'Artículo destacado', grupo: 'Portada', en: ['hispt'],
    sass: ['propio/organisms/_home'],
    html: `
<article class="hispt-featured">
    <a href="#" class="hispt-featured__image"><img src="paisaje.jpg" alt="Batalla naval"></a>
    <div class="hispt-featured__body">
        <span class="hispt-label">Edad Moderna</span>
        <h3 class="hispt-featured__title"><a href="#">La batalla de Lepanto</a></h3>
        <p class="hispt-featured__summary">La flota de la Liga Santa se enfrenta a la otomana.</p>
        <dl class="hispt-record">
            <div><dt>Fecha</dt><dd>7 de octubre de 1571</dd></div>
            <div><dt>Lugar</dt><dd>Golfo de Patras</dd></div>
        </dl>
        <ul class="hispt-tags"><li>Batallas</li><li>Mediterráneo</li></ul>
    </div>
</article>`
},
{
    id: 'card', nombre: 'Tarjetas de artículo', grupo: 'Portada', en: ['hispt'],
    sass: ['propio/organisms/_home'],
    html: `
<div class="hispt-articles">
    <article class="hispt-card">
        <a href="#" class="hispt-card__image" tabindex="-1" aria-hidden="true"><img src="paisaje.jpg" alt=""></a>
        <span class="hispt-label">Edad Contemporánea</span>
        <h3 class="hispt-card__title"><a href="#">El Dos de Mayo</a></h3>
        <dl class="hispt-record hispt-record--compact">
            <div><dt>Fecha</dt><dd>2 de mayo de 1808</dd></div>
            <div><dt>Lugar</dt><dd>Madrid</dd></div>
        </dl>
        <p class="hispt-card__summary">El levantamiento contra las tropas francesas.</p>
    </article>
    <article class="hispt-card">
        <a href="#" class="hispt-card__image" tabindex="-1" aria-hidden="true"><img src="paisaje.jpg" alt=""></a>
        <span class="hispt-label">Edad Antigua</span>
        <h3 class="hispt-card__title"><a href="#">El asedio de Numancia</a></h3>
        <dl class="hispt-record hispt-record--compact">
            <div><dt>Fecha</dt><dd>133 a. C.</dd></div>
            <div><dt>Lugar</dt><dd>Numancia</dd></div>
        </dl>
        <p class="hispt-card__summary">Escipión Emiliano cerca la ciudad.</p>
    </article>
</div>`
},
{
    id: 'search', nombre: 'Buscador de recursos', grupo: 'Portada', en: ['hispt'], suelto: true,
    sass: ['propio/organisms/_home'],
    html: `
<section class="hispt-search" aria-labelledby="recursos-titulo">
    <div class="hispt-container">
        <div class="hispt-search__intro">
            <span class="hispt-label hispt-label--light">Buscador de recursos</span>
            <h2 class="hispt-search__title" id="recursos-titulo">Todo lo que se ha escrito sobre un momento de la historia</h2>
            <p class="hispt-search__text">Busca un acontecimiento, un personaje o un año.</p>
        </div>
        <form class="hispt-search__form" role="search">
            <label for="buscador" class="hispt-sr-only">Buscar recursos</label>
            <input id="buscador" name="q" type="search" placeholder="Lepanto, Hispania romana, 1808…">
            <button type="submit">Buscar</button>
        </form>
        <div class="hispt-search__periods" aria-label="Buscar por época">
            <a href="#">Edad Antigua</a><a href="#">Edad Media</a><a href="#">Edad Moderna</a>
        </div>
    </div>
</section>`
},
{
    id: 'ephemeris', nombre: 'Efeméride', grupo: 'Portada', en: ['hispt'],
    sass: ['propio/organisms/_home'],
    html: `
<article class="hispt-ephemeris" aria-labelledby="efemeride-titulo">
    <span class="hispt-label">Tal día como hoy</span>
    <p class="hispt-ephemeris__date">
        <span class="hispt-ephemeris__day">7</span>
        <span class="hispt-ephemeris__month">octubre</span>
        <span class="hispt-ephemeris__year">1571</span>
    </p>
    <h2 class="hispt-ephemeris__title" id="efemeride-titulo">Batalla de Lepanto</h2>
    <p>La Liga Santa vence a la flota otomana.</p>
    <dl class="hispt-record hispt-record--compact"><div><dt>Lugar</dt><dd>Golfo de Patras</dd></div></dl>
</article>`
},
{
    id: 'tools', nombre: 'Lista de herramientas', grupo: 'Portada', en: ['hispt'],
    sass: ['propio/organisms/_home'],
    html: `
<div class="hispt-tools">
    <header class="hispt-heading"><h2 class="hispt-heading__title">Herramientas</h2></header>
    <ul>
        <li class="hispt-tools__item">
            <span class="hispt-tools__number">01</span>
            <div><h3><a href="#">Números romanos</a></h3><p>Convierte entre arábigos y romanos.</p></div>
        </li>
        <li class="hispt-tools__item is-soon">
            <span class="hispt-tools__number">02</span>
            <div><h3>Medidas antiguas</h3><p>Equivalencias por cultura.</p></div>
            <span class="hispt-tools__soon">Próximamente</span>
        </li>
    </ul>
</div>`
},
{
    id: 'sources', nombre: 'Webs de origen', grupo: 'Portada', en: ['hispt'], suelto: true,
    sass: ['propio/organisms/_home'],
    html: `
<section class="hispt-sources" aria-labelledby="fuentes-titulo">
    <div class="hispt-container">
        <h2 class="hispt-sources__title" id="fuentes-titulo">Recogemos artículos de</h2>
        <ul><li>Una revista de historia</li><li>Un archivo</li><li>Un museo</li></ul>
    </div>
</section>`
},
{
    id: 'o-header', nombre: 'Cabecera de una herramienta', grupo: 'Moléculas', en: ['hispt'],
    sass: ['propio/objects/_header'],
    html: `
<div class="o-header o-header--blue">
    <h1>Números romanos</h1>
</div>`
},
{
    id: 'tabset', nombre: 'Pestañas', grupo: 'Moléculas', en: ['hispt'],
    sass: ['propio/molecules/_tabset'],
    nota: 'Funciona con botones de radio, sin JavaScript.',
    html: `
<div class="tabset">
    <input type="radio" name="tabset" id="tab1" aria-controls="conversor" checked>
    <label for="tab1">Conversor</label>
    <input type="radio" name="tabset" id="tab2" aria-controls="info">
    <label for="tab2">Más información</label>
    <div class="tab-panels">
        <section id="conversor" class="tab-panel"><p>Escribe un número para convertirlo.</p></section>
        <section id="info" class="tab-panel"><p>Los romanos usaban siete letras.</p></section>
    </div>
</div>`
},
{
    id: 'select-box', nombre: 'Selector', grupo: 'Moléculas', en: ['hispt'], alto: 240,
    sass: ['propio/molecules/_select-box'],
    nota: 'Pulsa para desplegarlo. Funciona sin JavaScript.',
    html: `
<div class="select-box">
    <div class="select-box__current" tabindex="1">
        <div class="select-box__value">
            <input class="select-box__input" type="radio" id="0" value="arabic" name="conversor" checked>
            <p class="select-box__input-text">Arábigo - Romano</p>
        </div>
        <div class="select-box__value">
            <input class="select-box__input" type="radio" id="1" value="roman" name="conversor">
            <p class="select-box__input-text">Romano - Arábigo</p>
        </div>
    </div>
    <ul class="select-box__list">
        <li><label class="select-box__option" for="0" aria-hidden="true">Arábigo - Romano</label></li>
        <li><label class="select-box__option" for="1" aria-hidden="true">Romano - Arábigo</label></li>
    </ul>
</div>`
},
{
    id: 'admin-cabecera', nombre: 'Cabecera y menú de la cuenta', grupo: 'Admin', en: ['hispt'], ctx: 'admin', suelto: true, alto: 420,
    sass: ['propio/admin/_admin'],
    nota: 'El menú es un <code>popover</code>: pulsa el nombre para abrirlo.',
    html: `
<header class="hispt-admin-header">
    <button type="button" class="hispt-admin-header__toggle" popovertarget="admin-menu"><i class="fa-solid fa-bars" aria-hidden="true"></i><span>Menú</span></button>
    <a href="#" class="hispt-admin-header__logo" aria-label="HISPT, ir al panel">{% include 'svg/logo_red.svg' %}</a>
    <button type="button" class="hispt-account__trigger" popovertarget="admin-account" aria-label="Menú de la cuenta">
        <span class="hispt-account__avatar" aria-hidden="true">AN</span>
        <span class="hispt-account__name">Ana</span>
        <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
    </button>
    <div class="hispt-account" id="admin-account" popover>
        <div class="hispt-account__who"><b>Ana</b><span>ana@ejemplo.es</span></div>
        <ul>
            <li><a href="#"><i class="fa-solid fa-shield-halved" aria-hidden="true"></i>Seguridad</a></li>
            <li><a href="#"><i class="fa-solid fa-globe" aria-hidden="true"></i>Ver la web</a></li>
        </ul>
        <form method="post"><button type="submit"><i class="fa-solid fa-right-from-bracket" aria-hidden="true"></i>Cerrar sesión</button></form>
    </div>
</header>`
},
{
    id: 'admin-breadcrumb', nombre: 'Migas de pan', grupo: 'Admin', en: ['hispt'], ctx: 'admin', suelto: true,
    sass: ['propio/admin/_admin'],
    html: `
<nav aria-label="Migas de pan">
    <ol class="breadcrumbs">
        <li><a href="#">Inicio</a></li>
        <li><a href="#">Medidas</a></li>
        <li aria-current="page">Pie</li>
    </ol>
</nav>`
},
{
    id: 'admin-panel', nombre: 'Panel', grupo: 'Admin', en: ['hispt'], ctx: 'admin',
    sass: ['propio/admin/_admin-panel'],
    html: `
<div class="hispt-panel">
    <header class="hispt-panel__intro"><span class="hispt-label">Jueves, 1 de octubre</span><h1>Hola, Ana</h1></header>
    <ul class="hispt-panel__stats" aria-label="Resumen">
        <li><a href="#"><span class="hispt-panel__stat-label">Medidas</span><span class="hispt-panel__stat-total">128</span><span class="hispt-panel__stat-detail">12 culturas</span></a></li>
        <li><a href="#"><span class="hispt-panel__stat-label">Usuarios</span><span class="hispt-panel__stat-total">4</span><span class="hispt-panel__stat-detail">3 activos</span></a></li>
    </ul>
    <div class="hispt-panel__grid">
        <section aria-labelledby="panel-pendiente">
            <h2 id="panel-pendiente">Por completar</h2>
            <ul class="hispt-panel__pending">
                <li><a href="#"><span>Medidas sin fuente</span><span class="hispt-panel__count"><b>32</b> de 128</span><progress max="100" value="75" aria-label="Completado">75 %</progress></a></li>
            </ul>
        </section>
    </div>
</div>`
},
{
    id: 'admin-barra', nombre: 'Buscador y filtros', grupo: 'Admin', en: ['hispt'], ctx: 'admin', alto: 290,
    sass: ['propio/admin/_admin-list'], css: ['changelists'], clase: 'change-list',
    nota: '<code>is-active</code> marca el filtro aplicado.',
    html: `
<div class="hispt-toolbar">
    <form id="changelist-search" class="hispt-search-form" role="search">
        <label for="searchbar" class="hispt-sr-only">Buscar en medidas</label>
        <input type="search" name="q" id="searchbar" placeholder="Buscar…">
        <button type="submit">Buscar</button>
    </form>
    <div class="hispt-filters" role="group" aria-label="Filtros">
        <details class="hispt-filter is-active" name="hispt-filter" open>
            <summary>Cultura: <b>Roma</b></summary>
            <ul><li><a href="#">Todo</a></li><li><a href="#" aria-current="true">Roma</a></li><li><a href="#">Grecia</a></li></ul>
        </details>
        <details class="hispt-filter" name="hispt-filter">
            <summary>Tipo</summary>
            <ul><li><a href="#" aria-current="true">Todo</a></li></ul>
        </details>
        <a href="#" class="hispt-filters__clear">Quitar filtros</a>
    </div>
</div>`
},
{
    id: 'admin-vacio', nombre: 'Listado sin resultados', grupo: 'Admin', en: ['hispt'], ctx: 'admin',
    sass: ['propio/admin/_admin-list'], css: ['changelists'], clase: 'change-list',
    html: `<p class="hispt-empty">No hay nada que coincida con «Lepanto».</p>`
},
{
    id: 'admin-tabla', nombre: 'Tabla de un listado', grupo: 'Admin', en: ['hispt'], ctx: 'admin',
    sass: ['propio/admin/_admin-list'], css: ['changelists'], clase: 'change-list',
    nota: 'La tabla la genera Django.',
    html: `
<div id="content-main">
    <div class="module" id="changelist">
        <div class="changelist-form-container">
            <form id="changelist-form" method="post">
                <div class="results">
                    <table id="result_list">
                        <thead>
                            <tr>
                                <th scope="col" class="column-name"><div class="text"><a href="#">Medida</a></div></th>
                                <th scope="col" class="column-culture"><div class="text"><a href="#">Cultura</a></div></th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr><th class="field-name"><a href="#">Pie</a></th><td class="field-culture">Roma</td></tr>
                            <tr><th class="field-name"><a href="#">Estadio</a></th><td class="field-culture">Grecia</td></tr>
                        </tbody>
                    </table>
                </div>
                <nav class="paginator" aria-labelledby="pagination">
                    <h2 id="pagination" class="visually-hidden">Paginación</h2>
                    <ul><li><a role="button" href="#" aria-current="page" class="this-page">1</a></li><li><a role="button" href="#">2</a></li></ul>
                    2 medidas
                </nav>
            </form>
        </div>
    </div>
</div>`
},
{
    id: 'admin-formulario', nombre: 'Campos de formulario', grupo: 'Admin', en: ['hispt'], ctx: 'admin',
    sass: ['propio/admin/_admin-form'], css: ['forms'], clase: 'change-form',
    nota: 'Los genera Django; el estilo cuelga de <code>hispt-admin</code> en el <code>body</code>.',
    html: `
<form method="post" id="measure_form">
    <fieldset class="module aligned">
        <h2 class="fieldset-heading">Medida</h2>
        <div class="form-row field-name">
            <div class="flex-container"><label class="required" for="id_name">Nombre:</label><input type="text" class="vTextField" id="id_name" value="Pie"></div>
            <div class="help">Como aparece en la fuente.</div>
        </div>
        <div class="form-row errors field-value">
            <ul class="errorlist"><li>Introduce un número.</li></ul>
            <div class="flex-container"><label for="id_value">Valor:</label><input type="text" class="vTextField" id="id_value"></div>
        </div>
    </fieldset>
    <div class="submit-row">
        <input type="submit" value="Guardar" class="default" name="_save">
        <a href="#" class="deletelink">Eliminar</a>
    </div>
</form>`
},
{
    id: 'admin-modelos', nombre: 'Modelos de una sección', grupo: 'Admin', en: ['hispt'], ctx: 'admin',
    sass: ['propio/admin/_admin-permissions'],
    html: `
<ul class="hispt-models">
    <li><a href="#"><i class="fa-solid fa-ruler" aria-hidden="true"></i>Medidas</a><a href="#" class="hispt-models__add">Añadir</a></li>
    <li><a href="#"><i class="fa-solid fa-landmark" aria-hidden="true"></i>Culturas</a><a href="#" class="hispt-models__add">Añadir</a></li>
</ul>`
},
{
    id: 'admin-seguridad', nombre: 'Verificación en dos pasos', grupo: 'Admin', en: ['hispt'], ctx: 'admin',
    sass: ['propio/admin/_admin-security'],
    html: `
<section class="hispt-security">
    <h2>Verificación en dos pasos</h2>
    <p class="hispt-security__status is-on"><strong>Activada</strong> Al entrar te pedimos también el código de tu app.</p>
    <form method="post">
        <div class="hispt-security__field">
            <label for="id_code">Código</label>
            <input type="text" id="id_code" maxlength="16" aria-describedby="code-help">
            <p class="help" id="code-help">Cambia cada 30 segundos.</p>
        </div>
        <button type="submit" class="hispt-security__button">Activar</button>
        <a href="#" class="hispt-security__button is-secondary">Cancelar</a>
    </form>
</section>`
}
)
