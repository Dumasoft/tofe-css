// Cómo carga cada proyecto sus CSS. El orden importa: es el de sus plantillas base.html y admin/base_site.html
const CATALOGO = {
    elementos: [],
    // Orden de los grupos en el índice
    grupos: ['Base', 'Átomos', 'Moléculas', 'Organismos', 'Portada', 'Productos', 'Admin', 'Utilidades'],
    proyectos: {
        bookriders: {
            nombre: 'Book Riders',
            css: { web: ['bookriders', 'tofe'], login: ['bookriders', 'tofe', 'login'], admin: ['bookriders', 'tofe', 'admin'] },
            iconos: 'all.css',
            fuentes: [['nunito-regular', 'NunitoSans-Regular.woff2'], ['nunito-bold', 'NunitoSans-Bold.woff2']],
            clase: { web: '', login: '', admin: '' }
        },
        dumasoft: {
            nombre: 'Dumasoft',
            css: { web: ['dumasoft', 'tofe'], admin: ['dumasoft', 'tofe', 'admin'] },
            iconos: 'all.css',
            fuentes: [['Sora', 'Sora-latin.woff2', '100 800'], ['Inter', 'Inter-latin.woff2', '400 900'], ['Nasalization', 'nasalization.woff2', '100 900']],
            clase: { web: '', admin: '' }
        },
        hispt: {
            nombre: 'HISPT',
            css: { web: ['tofe', 'hispt'], admin: ['tofe', 'hispt', 'admin'] },
            iconos: 'fontawesome.css',
            fuentes: [['Source Sans Pro', 'SourceSansPro-Regular.ttf', '400'], ['Source Sans Pro', 'SourceSansPro-SemiBold.ttf', '600'],
                ['Source Sans Pro', 'SourceSansPro-Bold.ttf', '700'], ['Source Sans Pro', 'SourceSansPro-Black.ttf', '900']],
            clase: { web: 'hispt', admin: 'hispt-admin' }
        }
    },
    // Variables del tema que se enseñan como muestras de color. Sale solo la que el proyecto define
    colores: ['--principal-color', '--secondary-color', '--background-web', '--color-web-text', '--link-normal', '--link-normal-hover',
        '--link-menu-hover', '--border', '--background-input', '--text-breadcrumb', '--red', '--red-duma', '--dark-primary-color',
        '--dark-secondary-color', '--blue-button', '--gray-button', '--principal-color-modal', '--yellow-pastel', '--message-green',
        '--message-red', '--message-yellow', '--pastel-green', '--pastel-red', '--pastel-yellow', '--pastel-blue', '--pastel-purple'],
    fuentesTema: ['--regular-font', '--bold-font']
}
