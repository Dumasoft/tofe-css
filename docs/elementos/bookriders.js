// Elementos propios de Book Riders (sass/projects/bookriders) y los comunes que usa con su propio diseño
CATALOGO.elementos.push(
{
    id: 'menu', nombre: 'Cabecera del panel', grupo: 'Organismos', en: ['bookriders'], suelto: true,
    sass: ['tofe/organisms/_menu', 'tofe/atoms/_logo'],
    html: `
<header>
    <nav class="menu menu--black">
        <a href="#" class="logo" aria-label="Book Riders, ir al inicio">{% include 'svg/logo_new_white.svg' %}</a>
        <ul class="o-list o-list--horizontal menu--smarthphone">
            <li><button type="button" popovertarget="sidebar-menu" aria-label="Abrir el menú"><i class="fa-duotone fa-solid fa-bars"></i></button></li>
        </ul>
        <ul class="o-list o-list--horizontal menu--desktop">
            <li><a href="#">Mi biblioteca</a></li>
            <li><a href="#">Mi cuenta</a></li>
        </ul>
    </nav>
</header>`
},
{
    id: 'landing-header', nombre: 'Cabecera de la portada', grupo: 'Portada', en: ['bookriders'], suelto: true, alto: 330,
    sass: ['propio/organisms/_landing', 'tofe/organisms/_menu'],
    nota: 'El menú es un <code>popover</code>: pulsa las tres rayas para abrirlo.',
    html: `
<header>
    <nav class="menu menu--transparent landing-header">
        <a href="#" class="logo" aria-label="Book Riders, ir al inicio">{% include 'svg/logo_new.svg' %}</a>
        <ul class="o-list o-list--horizontal landing-header__actions">
            <li><a href="#" aria-label="Iniciar sesión"><i class="fa-duotone fa-solid fa-user"></i></a></li>
            <li><button type="button" popovertarget="landing-menu" aria-label="Abrir el menú"><i class="fa-duotone fa-solid fa-bars"></i></button></li>
        </ul>
        <div class="landing-menu" id="landing-menu" popover>
            <a href="#">Características</a>
            <a href="#">Planes de precios</a>
            <div class="landing-menu__footer">
                <a href="#" class="btn btn--primary btn--book rounded">Prueba gratis</a>
            </div>
        </div>
    </nav>
</header>`
},
{
    id: 'landing-hero', nombre: 'Presentación de la portada', grupo: 'Portada', en: ['bookriders'],
    sass: ['propio/organisms/_landing'],
    html: `
<div class="landing">
    <section class="landing__hero">
        <span class="landing__star" aria-hidden="true">{% include 'svg/star.svg' %}</span>
        <h1 class="landing__title landing__title--hero">Explora, organiza y comparte tu universo literario digital.</h1>
        <p class="landing__lead">Clasifica tu biblioteca por temas, añade notas y descubre nuevos libros.</p>
        <a href="#" class="btn btn--primary btn--book rounded">Prueba gratis</a>
    </section>
</div>`
},
{
    id: 'presentation-grid', nombre: 'Características', grupo: 'Portada', en: ['bookriders'],
    sass: ['tofe/organisms/_presentation-grid', 'propio/organisms/_presentation-grid'],
    html: `
<div class="presentation-bookriders presentation-grid">
    <div class="presentation-grid--item">
        <div class="presentation-grid--icon"><i class="fa-duotone fa-solid fa-books"></i></div>
        <div class="presentation-grid--description">
            <h3>Tu biblioteca</h3>
            <p>Todos tus libros con sus datos, su portada y su clasificación.</p>
        </div>
    </div>
    <div class="presentation-grid--item">
        <div class="presentation-grid--icon"><i class="fa-duotone fa-solid fa-note-sticky"></i></div>
        <div class="presentation-grid--description">
            <h3>Tus notas</h3>
            <p>Apuntes por libro, con etiquetas y subnotas.</p>
        </div>
    </div>
</div>`
},
{
    id: 'landing-steps', nombre: 'Recorrido por pasos', grupo: 'Portada', en: ['bookriders'],
    sass: ['propio/organisms/_landing'],
    nota: 'Los puntos son imágenes del proyecto: se pasan con <code>--landing-dot</code> y <code>--landing-dot-big</code>.',
    html: `
<div class="landing">
    <div class="landing-steps" style="--landing-dot: url('{% static 'img/punto_pequeno.svg' %}'); --landing-dot-big: url('{% static 'img/punto_grande.svg' %}')">
        <ol class="landing-steps__list">
            <li>Almacena tus libros con todos sus datos <span class="landing__highlight">(edición, ISBN, portada, etc.)</span></li>
            <li>Clasifica tus libros con el <span class="landing__highlight">sistema Dewey.</span></li>
            <li>Toma notas y compártelas con un enlace.</li>
        </ol>
        <span class="landing-steps__end" aria-hidden="true">{% include 'svg/star.svg' %}</span>
    </div>
</div>`
},
{
    id: 'landing-cta', nombre: 'Llamada final', grupo: 'Portada', en: ['bookriders'], alto: 600,
    sass: ['propio/organisms/_landing'],
    html: `
<div class="landing">
    <section class="landing-cta">
        <div class="landing-cta__card">
            <h2 class="landing__title">Prueba Book Riders <br> ¡es gratis!</h2>
            <p class="landing__lead">Clasifica tu biblioteca digital por temas y añade notas.</p>
            <a href="#" class="btn btn--primary btn--book rounded">Prueba gratis</a>
        </div>
    </section>
</div>`
},
{
    id: 'pricing', nombre: 'Planes de precios', grupo: 'Organismos', en: ['bookriders'],
    sass: ['propio/organisms/_pricing'],
    html: `
<div class="pricing">
    <div class="pricing--card pricing--current">
        <div class="pricing--badge pricing--badge--primary"><i class="fa-solid fa-star"></i> Tu plan actual</div>
        <div class="pricing--icon"><i class="fa-duotone fa-thin fa-note-sticky"></i></div>
        <h3>Básico (Gratis)</h3>
        <p>Para empezar tu biblioteca.</p>
        <p><b>Incluye:</b></p>
        <ul><li>Hasta 50 libros</li><li>10 notas por libro</li></ul>
    </div>
    <div class="pricing--card">
        <div class="pricing--badge"><i class="fa-solid fa-star"></i> El más popular</div>
        <div class="pricing--icon"><i class="fa-duotone fa-thin fa-note-sticky"></i> <i class="fa-duotone fa-thin fa-note-sticky"></i></div>
        <h3>Lector (precio al mes)</h3>
        <p>Para quien lee mucho.</p>
        <a href="#" class="btn btn--primary btn--book rounded full">Mejorar plan</a>
        <p><b>Incluye:</b></p>
        <ul><li>Libros ilimitados</li><li>Exportar notas</li></ul>
    </div>
</div>`
},
{
    id: 'footer', nombre: 'Pie de página', grupo: 'Organismos', en: ['bookriders'], suelto: true,
    sass: ['tofe/organisms/_footer', 'propio/organisms/_footer'],
    html: `
<footer class="footer footer--bookriders">
    {% include 'svg/footer_wavy.svg' %}
    <div class="content">
        <div class="footer--columns">
            <div class="footer--brand">
                {% include 'svg/logo_new_white.svg' %}
                <p>Tu biblioteca digital: organiza tus libros, toma notas y compártelas.</p>
            </div>
            <nav class="footer--column" aria-labelledby="footer-producto">
                <h2 id="footer-producto">Producto</h2>
                <ul><li><a href="#">Características</a></li><li><a href="#">Planes de precios</a></li></ul>
            </nav>
            <nav class="footer--column" aria-labelledby="footer-cuenta">
                <h2 id="footer-cuenta">Cuenta</h2>
                <ul><li><a href="#">Iniciar sesión</a></li><li><a href="#">Crear cuenta</a></li></ul>
            </nav>
            <nav class="footer--column" aria-labelledby="footer-legal">
                <h2 id="footer-legal">Legal</h2>
                <ul><li><a href="#">Privacidad</a></li><li><a href="#">Cookies</a></li></ul>
            </nav>
        </div>
        <div class="footer--bottom"><span>© 2026 Book Riders</span></div>
    </div>
</footer>`
},
{
    id: 'login', nombre: 'Acceso y registro', grupo: 'Organismos', en: ['bookriders'], ctx: 'login', alto: 760,
    sass: ['propio/organisms/_login'],
    html: `
<div class="o-container">
    <div class="container--login container--login--bookriders">
        <form class="form" method="POST">
            <div class="card">
                <div class="card--header">
                    {% include 'svg/star.svg' %}
                    <h1>Accede a tu biblioteca en Book Riders</h1>
                    <h2>Gestiona tus lecturas, crea notas y mucho más.</h2>
                </div>
                <div class="card--body">
                    <p><label for="id_username">Usuario:</label> <input type="text" id="id_username"></p>
                    <p><label for="id_password">Contraseña:</label> <input type="password" id="id_password"></p>
                </div>
                <div class="card--footer">
                    <div class="flex--space">
                        <div class="checkbox-row"><input type="checkbox" id="remember"><label for="remember">Recuérdame</label></div>
                        <a href="#">¿Has olvidado la contraseña?</a>
                    </div>
                    <div class="submit-row">
                        <button type="submit" class="submit btn btn--primary btn--book rounded"><span>Acceder</span></button>
                    </div>
                    <p>¿No tienes cuenta? <a href="#">Regístrate</a></p>
                </div>
            </div>
        </form>
    </div>
</div>`
},
{
    id: 'rating', nombre: 'Puntuación', grupo: 'Átomos', en: ['bookriders'], ctx: 'admin',
    sass: ['propio/atoms/_rating'],
    html: `
<div class="rating">
    <span class="resalt">{% include 'svg/star.svg' %}</span>
    <span class="resalt">{% include 'svg/star.svg' %}</span>
    <span class="resalt">{% include 'svg/star.svg' %}</span>
    <span class="no-resalt">{% include 'svg/star.svg' %}</span>
    <span class="no-resalt">{% include 'svg/star.svg' %}</span>
</div>`
},
{
    id: 'context-menu', nombre: 'Menú contextual', grupo: 'Moléculas', en: ['bookriders'], ctx: 'admin', alto: 220,
    sass: ['propio/molecules/_context-menu'],
    html: `
<div style="position: relative; width: 220px">
    <div class="context-menu">
        <button type="button" class="menu-item"><i class="fa-regular fa-pen"></i> Editar</button>
        <button type="button" class="menu-item"><i class="fa-regular fa-file-pdf"></i> Exportar a PDF</button>
        <button type="button" class="menu-item danger"><i class="fa-regular fa-trash"></i> Eliminar</button>
    </div>
</div>`
},
{
    id: 'card-list', nombre: 'Tarjetas de un listado', grupo: 'Admin', en: ['bookriders'], ctx: 'admin',
    sass: ['tofe/molecules/_cards', 'propio/molecules/_card-list', 'propio/admin/_list_content'], css: ['changelists'], clase: 'change-list',
    html: `
<div class="list_content">
    <div class="card-list">
        <div class="card">
            <img src="foto.jpg" class="card__avatar" alt="">
            <div>
                <h1 class="card__title">Marguerite Yourcenar</h1>
                <h2 class="card__subtitle">Bruselas, 1903</h2>
                <div class="card__info"><span class="card__badge">12 libros</span><span class="card__badge">Amigos</span></div>
            </div>
            <div class="card__actions"><a href="#" title="Editar"><i class="fa-duotone fa-solid fa-pen-to-square"></i></a></div>
        </div>
        <div class="card">
            <div class="tag-color" style="background: #59C2B5"></div>
            <div><h1 class="card__title">Historia</h1></div>
            <div class="card__actions"><a href="#" title="Editar"><i class="fa-duotone fa-solid fa-pen-to-square"></i></a></div>
        </div>
    </div>
</div>`
},
{
    id: 'book-row', nombre: 'Libro en «Mis libros»', grupo: 'Admin', en: ['bookriders'], ctx: 'admin',
    sass: ['tofe/organisms/_book', 'propio/organisms/_book'], css: ['changelists'], clase: 'change-list',
    html: `
<div class="book-list">
    <div class="book-row">
        <div class="content-admin-book border-bottom">
            <div class="book--data">
                <div class="book--cover"><img src="portada.jpg" alt=""></div>
                <div class="book--data--info">
                    <h1>Memorias de Adriano</h1>
                    <h2>Marguerite Yourcenar</h2>
                    <div class="info-book"><span class="date">ISBN del libro</span> · <i class="fa-regular fa-file-lines"></i> 368 pág.</div>
                    <div class="book--abstract"><p>El emperador repasa su vida en una carta a su sucesor.</p></div>
                    <div class="book--status"><span class="badge--book green">Leído</span></div>
                </div>
            </div>
        </div>
        <div class="tag-actions"><a href="#"><i class="fa-duotone fa-solid fa-pen-to-square"></i></a></div>
    </div>
</div>`
},
{
    id: 'dashboard', nombre: 'Resumen del inicio', grupo: 'Admin', en: ['bookriders'], ctx: 'admin',
    sass: ['propio/organisms/_dashboard'],
    html: `
<div class="dashboard--resume">
    <div class="resume">
        <h1>Mi biblioteca</h1>
        <h2>Tienes 24 libros</h2>
        <div class="resume--grid three">
            <a href="#" class="resume--item">
                <div class="resume--image"><img src="portada.jpg" alt=""><i class="fa-duotone fa-solid fa-eye"></i></div>
                <h3>Memorias de Adriano</h3>
                <p>Marguerite Yourcenar</p>
            </a>
            <a href="#" class="resume--item">
                <div class="resume--image"><img src="portada.jpg" alt=""><i class="fa-duotone fa-solid fa-eye"></i></div>
                <h3>El infinito en un junco</h3>
                <p>Irene Vallejo</p>
            </a>
        </div>
        <a href="#" class="btn btn--primary btn--book">Todos mis libros</a>
    </div>
</div>`
},
{
    id: 'notas', nombre: 'Nota', grupo: 'Admin', en: ['bookriders'], ctx: 'admin',
    sass: ['propio/organisms/_notes'],
    html: `
<div class="notes">
    <div class="note">
        <div class="note--header">
            <i class="icon--note fa-duotone fa-light fa-note-sticky"></i>
            <h1>La carta como confesión</h1>
            <div class="edit--form"><span class="edit--note"><i class="fa-duotone fa-solid fa-pen-to-square"></i></span></div>
        </div>
        <div class="note--text"><p>Adriano escribe para entenderse, no para justificarse.</p></div>
        <div class="note--tags"><span style="background-color: #59C2B5">Historia</span></div>
    </div>
</div>`
},
{
    id: 'profile-tabs', nombre: 'Pestañas de la cuenta', grupo: 'Admin', en: ['bookriders'], ctx: 'admin',
    sass: ['tofe/organisms/_profile', 'propio/organisms/_profile'],
    html: `
<nav class="profile--tabs">
    <ul>
        <li class="active"><a href="#" aria-current="page"><i class="fa-duotone fa-user"></i> Datos</a></li>
        <li><a href="#"><i class="fa-duotone fa-shield-halved"></i> Seguridad</a></li>
        <li><a href="#"><i class="fa-duotone fa-star"></i> Plan</a></li>
    </ul>
</nav>`
},
{
    id: 'upload-documento', nombre: 'Adjuntar un documento', grupo: 'Admin', en: ['bookriders'], ctx: 'admin',
    sass: ['propio/molecules/_zone_upload', 'propio/molecules/_upload_file'], css: ['forms'], clase: 'change-form',
    html: `
<div class="zone-document-upload">
    <div class="icon"><div class="rounded-icon blue"><i class="fa-regular fa-paperclip"></i></div></div>
    <div class="info-document">
        <div><p><b>Documento adjunto</b></p><p class="info">PDF, DOCX, XLSX</p></div>
    </div>
    <div class="upload-document"><label for="upload-document" class="btn btn--book btn--upload">Seleccionar</label></div>
</div>
<input type="file" class="upload-file" id="upload-document">`
},
{
    id: 'upload-imagen', nombre: 'Cambiar una imagen', grupo: 'Admin', en: ['bookriders'], ctx: 'admin',
    sass: ['propio/molecules/_zone_upload', 'propio/molecules/_upload_file'], css: ['forms'], clase: 'change-form',
    html: `
<div class="zone-image-upload">
    <img src="foto.jpg" alt="">
    <label for="upload-image" class="zone-image-upload--button" title="Cambiar imagen"><i class="fa-duotone fa-solid fa-camera"></i></label>
</div>
<input type="file" class="upload-file" id="upload-image">`
},
{
    id: 'casilla-seccion', nombre: 'Casilla con descripción', grupo: 'Admin', en: ['bookriders'], ctx: 'admin',
    sass: ['tofe/organisms/_book'], css: ['forms'], clase: 'change-form',
    html: `
<div class="module">
    <div class="content-admin-book">
        <div class="book-field">
            <div class="book-section">
                <span class="icon"><i class="fa-duotone fa-solid fa-eye"></i></span>
                <span class="info"><b>Pública</b><span>Cualquiera con el enlace puede leer la nota.</span></span>
                <input type="checkbox" id="id_public" checked><label for="id_public" class="track"></label>
            </div>
        </div>
    </div>
</div>`
}
)
