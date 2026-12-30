(() => {
    const estado = { proyecto: 'bookriders', ancho: 'escritorio', tema: 'claro' }
    const $ = (id) => document.getElementById(id)
    const nodo = (html) => {
        const plantilla = document.createElement('template')
        plantilla.innerHTML = html.trim()
        return plantilla.content.firstElementChild
    }
    const escapar = (texto) => texto.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

    // En el ordenador, los CSS salen de sass/ y las fuentes, los iconos y las imágenes de los proyectos, que se clonan junto a
    // tofe-css. GitHub Pages solo publica docs/: allí todo sale de lo que prepara generate_docs.sh. Con ?publicado se ve igual
    const local = ['', 'localhost', '127.0.0.1'].includes(location.hostname) && !new URLSearchParams(location.search).has('publicado')
    const recursos = (proyecto) => local ? `../../project-${proyecto}/${proyecto}/recursos` : `publicado/${proyecto}`
    const estilos = (proyecto) => local ? `../sass/projects/${proyecto}` : `publicado/${proyecto}/style`
    const iconos = (proyecto) => local ? [`${recursos(proyecto)}/style/${CATALOGO.proyectos[proyecto].iconos}`]
        : ['fontawesome/css/all.min.css', 'fontawesome/css/catalogo.css']
    const fuente = local ? '../sass' : 'https://github.com/Dumasoft/tofe-css/blob/master/sass'

    // Las fotos de los ejemplos no existen: se cambian por un hueco gris de su proporción
    const HUECOS = { foto: [200, 200], portada: [200, 300], paisaje: [800, 500] }
    const hueco = ([ancho, alto]) => 'data:image/svg+xml,' + encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="${ancho}" height="${alto}"><rect width="100%" height="100%" fill="#c9ced3"/></svg>`)

    // El código se enseña como en Django; para verlo, se resuelven sus include y static. Las rutas van completas: las de una
    // variable CSS se buscan desde la hoja que la usa, no desde la página
    const resolver = (html, proyecto) => html
        .replace(/{% include 'svg\/([\w.]+)' %}/g, (_, archivo) => CATALOGO.svg[`${proyecto}/${archivo}`] || '')
        .replace(/{% static '([^']+)' %}/g, (_, ruta) => new URL(`${recursos(proyecto)}/${ruta}`, location.href).href)
        .replace(/src="(foto|portada|paisaje)\.jpg"/g, (_, nombre) => `src="${hueco(HUECOS[nombre])}"`)

    function pagina(elemento, contenido) {
        const proyecto = CATALOGO.proyectos[estado.proyecto]
        const ctx = elemento.ctx || 'web'
        const admin = ctx === 'admin'
        const hoja = (ruta) => `<link rel="stylesheet" href="${ruta}">`
        // Publicado no hacen falta: las rutas del CSS ya llevan a sus fuentes
        const fuentes = !local ? '' : proyecto.fuentes.map(([familia, archivo, peso]) => `@font-face { font-family: "${familia}";
            src: url("${recursos(estado.proyecto)}/fonts/${archivo}"); font-display: swap; ${peso ? `font-weight: ${peso};` : ''} }`).join('\n')
        const caja = elemento.fila ? 'display: flex; flex-wrap: wrap; align-items: center; gap: 12px;'
            : elemento.columna ? 'display: grid; gap: 12px;' : ''
        const ejemplo = `<div id="ejemplo">${contenido}</div>`
        // En el admin hay reglas que cuelgan de #container y #content
        const cuerpo = !admin ? ejemplo
            : `<div id="container">${elemento.suelto ? ejemplo : `<div id="content" class="colM">${ejemplo}</div>`}</div>`
        return `<!doctype html><html lang="es" class="${estado.tema === 'oscuro' ? 'dark-theme' : ''}"><head><meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1">
            ${admin ? hoja('django/base.css') : ''}
            ${proyecto.css[ctx].map((css) => hoja(`${estilos(estado.proyecto)}/${css}.css`)).join('')}
            ${iconos(estado.proyecto).map(hoja).join('')}
            ${admin ? (elemento.css || []).map((css) => hoja(`django/${css}.css`)).join('') + hoja('django/responsive.css') : ''}
            <style>${fuentes}
                body { min-height: 0 !important; height: auto !important; margin: 0 !important; display: block !important; }
                #muestra { box-sizing: border-box; padding: ${elemento.suelto ? 0 : '24px'}; display: flow-root; }
                #container { height: auto !important; min-width: 0 !important; min-height: 0 !important; }
                #content { padding: 0 !important; margin: 0 !important; min-height: 0 !important; }
                #ejemplo { ${caja} }</style></head>
            <body class="${[proyecto.clase[ctx], elemento.clase].filter(Boolean).join(' ')}">
            <div id="muestra">${cuerpo}</div></body></html>`
    }

    function cargar(marco, elemento, contenido, alCargar) {
        marco.onload = () => {
            const doc = marco.contentDocument
            // Los enlaces y formularios de los ejemplos no llevan a ningún sitio
            doc.addEventListener('click', (e) => { if (e.target.closest('a')) e.preventDefault() })
            doc.addEventListener('submit', (e) => e.preventDefault())
            if (elemento.alto) marco.style.height = `${elemento.alto}px`
            else {
                const ajustar = () => { marco.style.height = `${Math.ceil(doc.getElementById('muestra').getBoundingClientRect().height)}px` }
                new marco.contentWindow.ResizeObserver(ajustar).observe(doc.getElementById('muestra'))
                ajustar()
            }
            if (alCargar) alCargar(doc)
        }
        marco.srcdoc = pagina(elemento, contenido)
    }

    // Cada ejemplo se carga cuando se acerca a la pantalla
    const pendientes = new Map()
    const vigia = new IntersectionObserver((entradas) => entradas.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return
        vigia.unobserve(target)
        pendientes.get(target)()
        pendientes.delete(target)
    }), { rootMargin: '600px' })

    const archivos = (elemento) => elemento.sass.map((ruta) => {
        const archivo = `${ruta.replace('propio/', `projects/${estado.proyecto}/`)}.sass`
        return `<a href="${fuente}/${archivo}">${archivo}</a>`
    }).join('')

    function ficha(elemento) {
        const codigo = elemento.html.trim()
        const id = `${estado.proyecto}/${elemento.id}`
        const seccion = nodo(`<section class="ficha" id="${id}">
            <header class="ficha__cabecera">
                <h3><a href="#${id}">${elemento.nombre}</a></h3>
                ${elemento.nota ? `<p>${elemento.nota}</p>` : ''}
            </header>
            <div class="ficha__muestra"><iframe title="${elemento.nombre}"></iframe></div>
            <details class="ficha__codigo">
                <summary>Ver el HTML</summary>
                <pre><code>${escapar(codigo)}</code></pre>
            </details>
            <footer class="ficha__pie">
                <div class="ficha__archivos">${archivos(elemento)}</div>
                <button type="button" class="ficha__copiar">Copiar HTML</button>
            </footer>
        </section>`)
        const marco = seccion.querySelector('iframe')
        pendientes.set(marco, () => cargar(marco, elemento, resolver(codigo, estado.proyecto)))
        vigia.observe(marco)
        const boton = seccion.querySelector('.ficha__copiar')
        boton.addEventListener('click', async () => {
            boton.textContent = await copiar(codigo) ? 'Copiado' : 'No se ha podido copiar'
            setTimeout(() => { boton.textContent = 'Copiar HTML' }, 1500)
        })
        return seccion
    }

    async function copiar(texto) {
        try {
            await navigator.clipboard.writeText(texto)
            return true
        } catch {
            // Sin permiso para el portapapeles (por ejemplo, al abrir el archivo directamente)
            const area = document.createElement('textarea')
            area.value = texto
            document.body.append(area)
            area.select()
            const hecho = document.execCommand('copy')
            area.remove()
            return hecho
        }
    }

    // Colores y fuentes: se leen del CSS compilado, así que siempre son los del tema actual
    function tema() {
        const id = `${estado.proyecto}/tema`
        const seccion = nodo(`<section class="ficha" id="${id}">
            <header class="ficha__cabecera">
                <h3><a href="#${id}">Colores y fuentes del tema</a></h3>
                <p>Variables de <code>settings/_theme.sass</code> y de <code>_color.sass</code>. Úsalas con <code>var(--nombre)</code>.</p>
            </header>
            <ul class="colores"></ul><dl class="fuentes"></dl>
            <iframe class="oculto" title="Tema" aria-hidden="true" tabindex="-1"></iframe>
            <footer class="ficha__pie"><div class="ficha__archivos">${archivos({ sass: ['propio/settings/_theme', 'tofe/generic/_color'] })}</div></footer>
        </section>`)
        cargar(seccion.querySelector('iframe'), {}, '', (doc) => {
            const estilo = doc.defaultView.getComputedStyle(doc.documentElement)
            const valor = (nombre) => estilo.getPropertyValue(nombre).trim()
            seccion.querySelector('.colores').innerHTML = CATALOGO.colores.filter(valor).map((nombre) =>
                `<li><span class="colores__muestra" style="background: ${escapar(valor(nombre))}"></span><code>${nombre}</code><span>${escapar(valor(nombre))}</span></li>`).join('')
            seccion.querySelector('.fuentes').innerHTML = CATALOGO.fuentesTema.filter(valor).map((nombre) =>
                `<div><dt><code>${nombre}</code></dt><dd>${escapar(valor(nombre))}</dd></div>`).join('')
            if (!valor('--principal-color')) {
                seccion.querySelector('.colores').outerHTML = `<p class="aviso">No se encuentra el CSS de este proyecto. Compílalo primero:
                    <code>sass --style=compressed sass/projects:sass/projects</code></p>`
            }
        })
        return seccion
    }

    function filtrar() {
        const texto = $('buscar').value.trim().toLowerCase()
        const visibles = new Set()
        elementosActuales().forEach((elemento) => {
            const datos = [elemento.nombre, elemento.html, elemento.sass.join(' ')].join(' ').toLowerCase()
            if (datos.includes(texto)) visibles.add(`${estado.proyecto}/${elemento.id}`)
        })
        if (!texto) visibles.add(`${estado.proyecto}/tema`)
        document.querySelectorAll('.ficha').forEach((f) => { f.hidden = !visibles.has(f.id) })
        document.querySelectorAll('#indice li').forEach((li) => { li.hidden = !visibles.has(li.dataset.id) })
        document.querySelectorAll('#indice section, .grupo').forEach((g) => { g.hidden = !g.querySelector('li:not([hidden]), .ficha:not([hidden])') })
        const vacio = document.querySelector('.sin-resultados')
        if (vacio) vacio.hidden = visibles.size > 0
    }

    const elementosActuales = () => CATALOGO.elementos.filter((e) => e.en.includes(estado.proyecto))

    function pintar() {
        vigia.disconnect()
        pendientes.clear()
        document.body.dataset.ancho = estado.ancho
        $('proyectos').innerHTML = Object.entries(CATALOGO.proyectos).map(([clave, { nombre }]) =>
            `<a href="#${clave}"${clave === estado.proyecto ? ' aria-current="page"' : ''}>${nombre}</a>`).join('')
        for (const grupo of ['ancho', 'tema']) {
            $(grupo).querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.valor === estado[grupo]))
        }
        const principal = $('elementos')
        const indice = $('indice')
        principal.replaceChildren()
        indice.replaceChildren()
        for (const grupo of CATALOGO.grupos) {
            const lista = elementosActuales().filter((e) => e.grupo === grupo)
            const fichas = lista.map(ficha)
            const enlaces = lista.map((e) => [e.id, e.nombre])
            if (grupo === 'Base') {
                fichas.unshift(tema())
                enlaces.unshift(['tema', 'Colores y fuentes del tema'])
            }
            if (!fichas.length) continue
            const seccion = nodo(`<div class="grupo"><h2>${grupo}</h2></div>`)
            seccion.append(...fichas)
            principal.append(seccion)
            indice.append(nodo(`<section><h2>${grupo}</h2><ul>${enlaces.map(([id, nombre]) =>
                `<li data-id="${estado.proyecto}/${id}"><a href="#${estado.proyecto}/${id}">${nombre}</a></li>`).join('')}</ul></section>`))
        }
        principal.append(nodo('<p class="sin-resultados" hidden>Ningún elemento coincide con la búsqueda.</p>'))
        filtrar()
    }

    // La dirección guarda el proyecto y el elemento: #dumasoft/botones
    function ir() {
        const [proyecto, id] = decodeURIComponent(location.hash.slice(1)).split('/')
        const cambia = CATALOGO.proyectos[proyecto] && proyecto !== estado.proyecto
        if (cambia) {
            estado.proyecto = proyecto
            pintar()
        }
        if (id) document.getElementById(`${estado.proyecto}/${id}`)?.scrollIntoView()
        else if (cambia) window.scrollTo(0, 0)
    }

    for (const grupo of ['ancho', 'tema']) {
        $(grupo).addEventListener('click', (e) => {
            const valor = e.target.dataset.valor
            if (!valor || valor === estado[grupo]) return
            estado[grupo] = valor
            pintar()
        })
    }
    $('buscar').addEventListener('input', filtrar)
    window.addEventListener('hashchange', ir)
    pintar()
    ir()
})()
