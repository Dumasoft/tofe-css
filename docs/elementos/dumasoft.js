// Elementos propios de Dumasoft (sass/projects/dumasoft) y los comunes que usa con su propio diseño
CATALOGO.elementos.push(
{
    id: 'menu', nombre: 'Cabecera de la web', grupo: 'Organismos', en: ['dumasoft'], suelto: true,
    sass: ['tofe/organisms/_menu', 'propio/organisms/_menu-compact'],
    nota: '<code>aria-current="page"</code> marca la página actual.',
    html: `
<header>
    <nav class="menu menu--rojo_duma menu--compact">
        <a href="#" class="logo" aria-label="DumaSoft, inicio">{% include 'svg/logo_new.svg' %}</a>
        <ul class="o-list o-list--horizontal menu--smarthphone">
            <li id="display-menu"><a href="#" aria-label="Menú"><i class="fad fa-ellipsis-h"></i></a></li>
        </ul>
        <ul class="o-list o-list--horizontal menu--desktop">
            <li><a href="#" aria-current="page">Inicio</a></li>
            <li><a href="#">Productos</a></li>
            <li><a href="#">Contacto</a></li>
        </ul>
    </nav>
</header>`
},
{
    id: 'footer', nombre: 'Pie de página', grupo: 'Organismos', en: ['dumasoft'], suelto: true,
    sass: ['tofe/organisms/_footer', 'propio/organisms/_footer'],
    html: `
<footer class="footer footer--dumasoft">
    <div class="footer--sections">
        <div class="footer--section">
            {% include 'svg/logo_new.svg' %}
            <p>Desarrollamos soluciones digitales que conectan ideas, datos y personas.</p>
            <div class="social">
                <a href="#" aria-label="DumaSoft en LinkedIn"><i class="fa-brands fa-square-linkedin"></i></a>
                <a href="#" aria-label="DumaSoft en GitHub"><i class="fa-brands fa-square-github"></i></a>
            </div>
        </div>
        <div class="footer--section">
            <h1 class="text-lowercase">Productos</h1>
            <ul>
                <li><i class="fa-solid fa-chevron-right"></i><a href="#">Book Riders</a></li>
                <li><i class="fa-solid fa-chevron-right"></i><a href="#">HISPT</a></li>
            </ul>
        </div>
        <div class="footer--section">
            <h1 class="text-lowercase">Contacto</h1>
            <ul><li><i class="fa-light fa-mailbox"></i><a href="#">Escríbenos</a></li></ul>
        </div>
    </div>
    <div class="sub--footer">
        <div class="copyright"><p>® 2026 Todos los derechos reservados</p></div>
        <span><a href="#">Aviso legal</a> · <a href="#">Política de privacidad</a></span>
    </div>
</footer>`
},
{
    id: 'presentation-grid', nombre: 'Presentación', grupo: 'Portada', en: ['dumasoft'],
    sass: ['tofe/organisms/_presentation-grid', 'propio/organisms/_presentation-grid', 'propio/organisms/_page'],
    html: `
<div class="presentation-grid--text">
    <h1 class="presentation-grid--title text-center">Plataforma para la divulgación</h1>
    <p class="presentation-grid--subtitle text-center">Herramientas destinadas a la investigación y divulgación</p>
</div>
<div class="presentation-dumasoft">
    <div class="presentation-grid presentation-dumasoft">
        <div class="presentation-grid--item"><h1>Investigar</h1><p>Fuentes, medidas y mapas en un mismo sitio.</p></div>
        <div class="presentation-grid--item"><h1>Leer</h1><p>Tu biblioteca, con notas y etiquetas.</p></div>
        <div class="presentation-grid--item"><h1>Divulgar</h1><p>Publicaciones para contar la historia.</p></div>
    </div>
</div>`
},
{
    id: 'home-feature', nombre: 'Dato destacado', grupo: 'Portada', en: ['dumasoft'],
    sass: ['propio/organisms/_home', 'propio/organisms/_catalog'],
    html: `
<section class="catalog__section catalog__section--dark home-feature">
    <div class="o-container home-feature__inner">
        <div>
            <span class="catalog__eyebrow">¿Sabías que…? · La medida del día</span>
            <h2 class="home-feature__title">Un pie romano medía <strong>29,6 cm</strong></h2>
            <p class="home-feature__text">Se dividía en dieciséis dedos.</p>
            <a class="btn btn--primary btn--book" href="#">Descubre más medidas</a>
        </div>
    </div>
</section>`
},
{
    id: 'home-principles', nombre: 'Principios', grupo: 'Portada', en: ['dumasoft'],
    sass: ['propio/organisms/_home', 'propio/organisms/_catalog'],
    html: `
<section class="catalog__section home-principles">
    <div class="o-container">
        <header class="catalog__header catalog__header--center">
            <h2>Tecnología al servicio de la historia</h2>
            <p>Un pequeño estudio que une la investigación con el software.</p>
        </header>
        <ul class="home-principles__grid">
            <li class="home-principles__item">
                <span class="home-principles__icon"><i class="fa-solid fa-landmark"></i></span>
                <h3>Rigor</h3><p>Cada dato, con su fuente.</p>
            </li>
            <li class="home-principles__item">
                <span class="home-principles__icon"><i class="fa-solid fa-code"></i></span>
                <h3>Código abierto</h3><p>Publicamos lo que usamos.</p>
            </li>
            <li class="home-principles__item">
                <span class="home-principles__icon"><i class="fa-solid fa-users"></i></span>
                <h3>Para todos</h3><p>Hecho para aprender y enseñar.</p>
            </li>
        </ul>
    </div>
</section>`
},
{
    id: 'home-news', nombre: 'Novedades', grupo: 'Portada', en: ['dumasoft'],
    sass: ['propio/organisms/_home', 'propio/organisms/_catalog'],
    html: `
<section class="catalog__section home-news">
    <div class="o-container home-news__inner">
        <header class="catalog__header home-news__header">
            <h2>Lo último que hemos lanzado</h2>
            <p>Nuevas apps, versiones y librerías.</p>
        </header>
        <ol class="product-sheet__changelog home-news__list">
            <li>
                <h3><a href="#">Nueva versión del catálogo</a> <time datetime="2026-10-01">1 oct 2026</time></h3>
                <span class="catalog-chip">Versión</span>
                <p>Los elementos de la librería, por proyecto.</p>
            </li>
            <li>
                <h3><a href="#">Primera publicación</a> <time datetime="2026-09-01">1 sep 2026</time></h3>
                <span class="catalog-chip">Lanzamiento</span>
                <p>La librería se separa por proyectos.</p>
            </li>
        </ol>
    </div>
</section>`
},
{
    id: 'catalog-chip', nombre: 'Etiqueta de estado', grupo: 'Productos', en: ['dumasoft'],
    sass: ['propio/organisms/_catalog'], fila: true,
    html: `
<span class="catalog-chip catalog-chip--available">Disponible</span>
<span class="catalog-chip catalog-chip--development">En desarrollo</span>
<span class="catalog-chip">Web</span>`
},
{
    id: 'catalog-hero', nombre: 'Cabecera del catálogo', grupo: 'Productos', en: ['dumasoft'],
    sass: ['propio/organisms/_catalog'],
    html: `
<main class="catalog">
    <header class="o-container catalog__hero">
        <h1 class="catalog__title">Software de divulgación histórica</h1>
        <p class="catalog__lead">Utilidades para estudiantes, divulgadores, lectores e investigadores.</p>
        <dl class="catalog__stats">
            <div><dt>Productos</dt><dd>6</dd></div>
            <div><dt>Open source</dt><dd>3</dd></div>
        </dl>
    </header>
</main>`
},
{
    id: 'catalog-card', nombre: 'Tarjetas de producto', grupo: 'Productos', en: ['dumasoft'],
    sass: ['propio/organisms/_catalog'],
    nota: 'La rejilla admite <code>catalog__grid--one</code> y <code>catalog__grid--two</code>.',
    html: `
<div class="catalog__grid catalog__grid--two">
    <article class="catalog-card">
        <div class="catalog-card__media catalog-card__media--icon">
            <i class="fa-solid fa-book"></i>
            <span class="catalog-card__status"><span class="catalog-chip catalog-chip--available">Disponible</span></span>
        </div>
        <div class="catalog-card__body">
            <div class="catalog-card__heading">
                <span class="catalog-card__icon"><i class="fa-solid fa-book"></i></span>
                <div>
                    <h3 class="catalog-card__name"><a href="#">Book Riders</a></h3>
                    <p class="catalog-card__tagline">Tu biblioteca digital</p>
                </div>
            </div>
            <p class="catalog-card__text">Organiza tus libros, toma notas y compártelas.</p>
            <div class="catalog-card__footer"><span class="btn btn--primary btn--book">Ver producto</span></div>
        </div>
    </article>
    <article class="catalog-card">
        <div class="catalog-card__media catalog-card__media--icon">
            <i class="fa-solid fa-landmark"></i>
            <span class="catalog-card__status"><span class="catalog-chip catalog-chip--development">En desarrollo</span></span>
        </div>
        <div class="catalog-card__body">
            <div class="catalog-card__heading">
                <span class="catalog-card__icon"><i class="fa-solid fa-landmark"></i></span>
                <div>
                    <h3 class="catalog-card__name"><a href="#">HISPT</a></h3>
                    <p class="catalog-card__tagline">Divulgación histórica</p>
                </div>
            </div>
            <p class="catalog-card__text">Artículos y un buscador de recursos.</p>
            <div class="catalog-card__footer"><span class="btn btn--primary btn--book">Ver producto</span></div>
        </div>
    </article>
</div>`
},
{
    id: 'catalog-install', nombre: 'Comando para copiar', grupo: 'Productos', en: ['dumasoft'],
    sass: ['propio/organisms/_catalog'],
    html: `
<div class="catalog-install">
    <code>pip install paquete</code>
    <button type="button" class="catalog-install__copy" data-copy="pip install paquete" title="Copiar" aria-label="Copiar"><i class="fa-regular fa-copy"></i></button>
</div>`
},
{
    id: 'product-sheet', nombre: 'Ficha de producto', grupo: 'Productos', en: ['dumasoft'],
    sass: ['propio/organisms/_catalog'],
    html: `
<main class="o-container product-sheet">
    <nav class="product-sheet__breadcrumb" aria-label="Migas de pan">
        <a href="#">Productos</a> <i class="fa-solid fa-chevron-right"></i>
        <a href="#">Lectura</a> <i class="fa-solid fa-chevron-right"></i>
        <span aria-current="page">Book Riders</span>
    </nav>
    <section class="product-sheet__hero">
        <div>
            <span class="product-sheet__icon"><i class="fa-solid fa-book"></i></span>
            <h1 class="product-sheet__title">Book Riders</h1>
            <p class="product-sheet__tagline">Tu biblioteca digital</p>
            <div class="product-sheet__chips">
                <span class="catalog-chip catalog-chip--available">Disponible</span>
                <span class="catalog-chip">Web</span>
            </div>
            <div class="product-sheet__text"><p>Organiza tus libros, toma notas y compártelas con quien quieras.</p></div>
            <p class="product-sheet__highlight"><i class="fa-solid fa-star"></i> Clasificación Dewey incluida</p>
            <div class="product-sheet__actions"><a class="btn btn--primary btn--book" href="#">Abrir la web</a></div>
        </div>
        <div class="product-sheet__illustration product-sheet__illustration--icon"><i class="fa-solid fa-book"></i></div>
    </section>
    <section class="product-sheet__section">
        <h2>Características</h2>
        <ul class="product-sheet__features">
            <li><i class="fa-solid fa-circle-check"></i><span>Notas con etiquetas</span></li>
            <li><i class="fa-solid fa-circle-check"></i><span>Exportar a PDF</span></li>
        </ul>
    </section>
</main>`
},
{
    id: 'contact-form', nombre: 'Formulario de contacto', grupo: 'Organismos', en: ['dumasoft'],
    sass: ['propio/organisms/_contact-page'],
    html: `
<div class="contact-page__card">
    <form method="post" class="contact-form">
        <h2>Escríbenos</h2>
        <div class="contact-form__alert" role="alert"><i class="fa-solid fa-circle-exclamation"></i><span>Revisa los campos marcados.</span></div>
        <div class="contact-form__row">
            <div class="contact-form__field"><label for="id_name">Nombre</label><input type="text" id="id_name"></div>
            <div class="contact-form__field contact-form__field--error">
                <label for="id_email">Email</label><input type="email" id="id_email" value="correo">
                <p class="contact-form__error">Escribe un correo válido.</p>
            </div>
        </div>
        <div class="contact-form__field"><label for="id_message">Mensaje</label><textarea id="id_message" rows="4"></textarea></div>
        <button type="submit" class="btn btn--primary btn--book"><i class="fa-solid fa-paper-plane"></i> Enviar mensaje</button>
    </form>
</div>`
},
{
    id: 'contact-channels', nombre: 'Vías de contacto', grupo: 'Organismos', en: ['dumasoft'],
    sass: ['propio/organisms/_contact-page'],
    html: `
<ul class="contact-page__channels">
    <li>
        <span class="catalog-card__icon"><i class="fa-solid fa-envelope"></i></span>
        <div><span class="contact-page__label">Email</span><a href="#">correo@ejemplo.es</a></div>
    </li>
    <li>
        <span class="catalog-card__icon"><i class="fa-solid fa-location-dot"></i></span>
        <div><span class="contact-page__label">Dónde estamos</span><span>A Coruña</span></div>
    </li>
</ul>`
},
{
    id: 'legal-page', nombre: 'Página legal', grupo: 'Organismos', en: ['dumasoft'],
    sass: ['tofe/organisms/_legal-page', 'propio/organisms/_legal-page', 'propio/organisms/_catalog'],
    html: `
<main class="catalog legal-page">
    <header class="o-container catalog__hero">
        <h1 class="catalog__title">Política de privacidad</h1>
        <p class="catalog__lead">Qué datos guardamos y para qué.</p>
        <span class="catalog-chip legal-page__updated"><i class="fa-regular fa-calendar"></i> Actualizada el 1 de octubre de 2026</span>
    </header>
    <div class="o-container legal-page__body">
        <section class="legal-page__summary" aria-labelledby="legal-summary">
            <h2 id="legal-summary">En resumen</h2>
            <ul><li>Solo guardamos lo que nos escribes.</li><li>No lo compartimos con nadie.</li></ul>
        </section>
        <article class="legal-page__content">
            <h2>Qué datos guardamos</h2>
            <p>Tu nombre, tu correo y tu mensaje.</p>
        </article>
        <aside class="legal-page__contact">
            <span class="catalog-card__icon"><i class="fa-solid fa-envelope"></i></span>
            <p>¿Tienes alguna duda sobre tus datos? Usa el <a href="#">formulario de contacto</a>.</p>
        </aside>
    </div>
</main>`
},
{
    id: 'login', nombre: 'Acceso', grupo: 'Organismos', en: ['dumasoft'], suelto: true, alto: 720,
    sass: ['propio/organisms/_login-page', 'propio/organisms/_contact-page'],
    html: `
<main class="login-page">
    <div class="login-page__card">
        <aside class="login-page__brand">
            <a class="login-page__logo" href="#" aria-label="Ir a dumasoft.io">{% include 'svg/logo_new.svg' %}</a>
            <div>
                <span class="catalog__eyebrow">Panel de administración</span>
                <p class="login-page__claim">Herramientas para la investigación y la divulgación histórica.</p>
            </div>
        </aside>
        <form class="contact-form login-page__form" method="post">
            <a class="login-page__logo login-page__logo--mobile" href="#" aria-label="Ir a dumasoft.io">{% include 'svg/logo_new.svg' %}</a>
            <div><h1>Accede a tu cuenta</h1><p class="login-page__lead">Introduce tus datos para entrar en el panel.</p></div>
            <div class="contact-form__field"><label for="id_username">Usuario</label><input type="text" id="id_username"></div>
            <div class="contact-form__field"><label for="id_password">Contraseña</label><input type="password" id="id_password"></div>
            <label class="login-page__remember" for="id_remember"><input type="checkbox" id="id_remember"> Recuérdame</label>
            <button type="submit" class="btn btn--primary btn--book login-page__submit"><i class="fa-solid fa-right-to-bracket"></i> Acceder</button>
            <a class="login-page__back" href="#"><i class="fa-solid fa-arrow-left"></i> Volver a dumasoft.io</a>
        </form>
    </div>
</main>`
},
{
    id: 'label', nombre: 'Etiqueta', grupo: 'Átomos', en: ['dumasoft'], fila: true,
    sass: ['propio/atoms/_label'],
    nota: 'La usa el currículum.',
    html: `
<span class="label label--green">Django</span>
<span class="label label--green">Swift</span>`
},
{
    id: 'curriculum', nombre: 'Currículum: nivel', grupo: 'Organismos', en: ['dumasoft'],
    sass: ['propio/organisms/_curriculum'],
    nota: 'Tres niveles: <code>medium</code>, <code>advanced</code> y <code>expert</code>.',
    html: `
<div class="curriculum">
    <div class="curriculum--info">
        <h3>Lenguajes de programación</h3>
        <p>PHP</p>
        <div class="progress"><div class="progress--value medium"></div></div>
        <p>Python</p>
        <div class="progress"><div class="progress--value advanced"></div></div>
        <p>Swift</p>
        <div class="progress"><div class="progress--value expert"></div></div>
    </div>
</div>`
},
{
    id: 'admin-cabecera', nombre: 'Cabecera y menú de la cuenta', grupo: 'Admin', en: ['dumasoft'], ctx: 'admin', suelto: true, alto: 430,
    sass: ['propio/organisms/_menu-compact', 'tofe/organisms/_menu'],
    nota: 'El menú es un <code>popover</code>: pulsa el nombre para abrirlo.',
    html: `
<header id="header">
    <nav class="menu menu--rojo_duma menu--compact menu--admin-bar">
        <button type="button" class="menu--admin-toggle" popovertarget="sidebar-menu" aria-label="Abrir el menú"><i class="fa-duotone fa-solid fa-bars"></i></button>
        <a href="#" class="logo" aria-label="DumaSoft, ir al panel">{% include 'svg/logo_new.svg' %}</a>
        <button type="button" class="account-menu__trigger" popovertarget="account-menu" aria-label="Menú de la cuenta">
            <span class="account-menu__avatar" aria-hidden="true">AN</span>
            <span class="account-menu__name">Ana</span>
            <i class="fa-solid fa-chevron-down account-menu__chevron" aria-hidden="true"></i>
        </button>
        <div class="account-menu" id="account-menu" popover>
            <div class="account-menu__header">
                <span class="account-menu__avatar account-menu__avatar--large" aria-hidden="true">AN</span>
                <div class="account-menu__who"><b>Ana</b><span>ana@ejemplo.es</span><span class="account-menu__role">Equipo</span></div>
            </div>
            <ul class="account-menu__items">
                <li><a href="#"><i class="fa-duotone fa-solid fa-shield-halved"></i><span>Seguridad</span></a></li>
                <li><a href="#"><i class="fa-duotone fa-solid fa-globe"></i><span>Ver la web</span></a></li>
            </ul>
            <form method="post" class="account-menu__logout">
                <button type="submit"><i class="fa-duotone fa-solid fa-right-from-bracket"></i><span>Cerrar sesión</span></button>
            </form>
        </div>
    </nav>
</header>`
},
{
    id: 'admin-panel', nombre: 'Panel: resumen', grupo: 'Admin', en: ['dumasoft'], ctx: 'admin',
    sass: ['propio/organisms/_admin-panel'],
    html: `
<div class="admin-panel">
    <header class="admin-panel__intro">
        <p class="admin-panel__eyebrow">Jueves, 1 de octubre</p>
        <h1 class="admin-panel__title">Hola, Ana</h1>
        <p class="admin-panel__lead">Esto es lo que tienes pendiente hoy en DumaSoft.</p>
    </header>
    <section class="admin-panel__stats" aria-label="Resumen">
        <a class="admin-panel__stat" href="#">
            <span class="admin-panel__stat-icon"><i class="fa-duotone fa-solid fa-list-check"></i></span>
            <span class="admin-panel__stat-value">8</span>
            <span class="admin-panel__stat-label">Tareas pendientes</span>
        </a>
        <a class="admin-panel__stat" href="#">
            <span class="admin-panel__stat-icon"><i class="fa-duotone fa-solid fa-envelope"></i></span>
            <span class="admin-panel__stat-value">3</span>
            <span class="admin-panel__stat-label">Mensajes sin archivar</span>
        </a>
        <a class="admin-panel__stat" href="#">
            <span class="admin-panel__stat-icon"><i class="fa-duotone fa-solid fa-diagram-project"></i></span>
            <span class="admin-panel__stat-value">5</span>
            <span class="admin-panel__stat-label">Proyectos</span>
        </a>
    </section>
</div>`
},
{
    id: 'admin-fieldset', nombre: 'Formulario: secciones y casillas', grupo: 'Admin', en: ['dumasoft'], ctx: 'admin',
    sass: ['propio/molecules/_book-fieldset', 'propio/admin/_admin-form', 'tofe/organisms/_book'], css: ['forms'], clase: 'change-form',
    html: `
<div class="module">
    <div class="content-admin-book admin-form">
        <h2 class="book-fieldset__title">Datos</h2>
        <div class="book-line book-line--inline">
            <div class="book-field"><label for="id_first">Nombre:</label><input type="text" id="id_first" class="vTextField"></div>
            <div class="book-field"><label for="id_last">Apellidos:</label><input type="text" id="id_last" class="vTextField"></div>
        </div>
        <h2 class="book-fieldset__title">Permisos</h2>
        <div class="book-line">
            <div class="book-field">
                <div class="book-section">
                    <span class="icon"><i class="fa-duotone fa-solid fa-user-check"></i></span>
                    <span class="info"><b>Activo</b><span>Puede entrar en el panel.</span></span>
                    <input type="checkbox" id="id_active" checked>
                    <label for="id_active" class="track" aria-hidden="true"></label>
                </div>
            </div>
        </div>
    </div>
</div>`
},
{
    id: 'admin-password', nombre: 'Estado de la contraseña', grupo: 'Admin', en: ['dumasoft'], ctx: 'admin',
    sass: ['propio/admin/_password'], css: ['forms'], clase: 'change-form',
    html: `
<div class="password-status password-status--on">
    <span class="password-status__icon"><i class="fa-duotone fa-solid fa-lock-keyhole"></i></span>
    <div class="password-status__info"><b>Tiene contraseña</b><span>Último cambio: 1 de octubre de 2026.</span></div>
    <a class="btn btn--book btn--primary password-status__button" href="#"><i class="fa-solid fa-key"></i> Cambiar contraseña</a>
</div>
<p class="password-status__note"><i class="fa-solid fa-circle-info"></i> La contraseña no se guarda tal cual, así que nadie puede verla.</p>`
},
{
    id: 'admin-tabla', nombre: 'Tabla de un listado', grupo: 'Admin', en: ['dumasoft'], ctx: 'admin',
    sass: ['propio/admin/_admin-list'], css: ['changelists'], clase: 'change-list admin-list',
    nota: 'La tabla la genera Django; el estilo cuelga de <code>admin-list</code> en el <code>body</code>.',
    html: `
<div id="content-main">
    <div class="module" id="changelist">
        <div class="changelist-form-container">
            <form id="changelist-form" method="post">
                <div class="results">
                    <table id="result_list">
                        <thead>
                            <tr>
                                <th scope="col" class="column-name"><div class="text"><a href="#">Nombre</a></div></th>
                                <th scope="col" class="column-email"><div class="text"><a href="#">Correo</a></div></th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr><th class="field-name"><a href="#">Ana</a></th><td class="field-email">ana@ejemplo.es</td></tr>
                            <tr><th class="field-name"><a href="#">Luis</a></th><td class="field-email">luis@ejemplo.es</td></tr>
                        </tbody>
                    </table>
                </div>
            </form>
        </div>
    </div>
</div>`
}
)
