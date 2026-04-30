const servicios = [
    {
        nombre: "Desarrollo Web",
        descripcion: "Creación de sitios dinámicos y responsivos adaptados a las necesidades del cliente.",
        tiempo: "2 a 4 semanas",
        precio: "$6,000 - $15,000+",
        imagen: "img/desarrollo-web.png",
        premium: true
    },
    {
        nombre: "Mantenimiento PC",
        descripcion: "Mantenimiento preventivo y correctivo para equipos de cómputo.",
        tiempo: "1 a 2 días",
        precio: "$400 - $1,200",
        imagen: "img/mantenimiento.jpg",
        premium: false
    },
    {
        nombre: "Instalación de Redes",
        descripcion: "Configuración e instalación de redes LAN y WiFi empresariales o domésticas.",
        tiempo: "2 a 5 días",
        precio: "$2,500 - $10,000+",
        imagen: "img/redes.jpg",
        premium: true
    },
    {
        nombre: "Bases de Datos",
        descripcion: "Diseño, implementación y administración de bases de datos seguras.",
        tiempo: "1 a 3 semanas",
        precio: "$5,000 - $12,000+",
        imagen: "img/bases.jpg",
        premium: true
    },
    {
        nombre: "Soporte Técnico",
        descripcion: "Solución de problemas técnicos en hardware y software.",
        tiempo: "1 a 3 horas",
        precio: "$350 - $800",
        imagen: "img/servicio.jpg",
        premium: false
    },
    {
        nombre: "Desarrollo de Apps",
        descripcion: "Creación de aplicaciones móviles funcionales y personalizadas.",
        tiempo: "1 a 3 meses",
        precio: "$20,000 - $80,000+",
        imagen: "img/apps.png",
        premium: true
    },
    {
        nombre: "Seguridad Informática",
        descripcion: "Implementación de medidas de seguridad y protección de sistemas.",
        tiempo: "1 a 2 semanas",
        precio: "$6,000 - $25,000+",
        imagen: "img/seguridad.jpg",
        premium: true
    },
    {
        nombre: "Respaldo de Información",
        descripcion: "Configuración de respaldos y recuperación de información.",
        tiempo: "1 a 3 días",
        precio: "$600 - $3,500",
        imagen: "img/respaldo.jpg",
        premium: false
    },
    {
        nombre: "Instalación de Software",
        descripcion: "Instalación y configuración de sistemas operativos y programas.",
        tiempo: "1 a 3 horas",
        precio: "$300 - $800",
        imagen: "img/instalacion.jpg",
        premium: false
    },
    {
        nombre: "Consultoría TI",
        descripcion: "Asesoría tecnológica especializada para proyectos e infraestructura.",
        tiempo: "Por proyecto / Hora",
        precio: "$800 - $1,500 por hora",
        imagen: "img/consultoria.jpg",
        premium: true
    }
];

document.getElementById("encabezado").innerHTML = `
    <h1>DevSolutions ISC</h1>
    <nav>
        <a href="index.html">Inicio</a>
        <a href="servicios.html">Servicios</a>
    </nav>
`;

document.getElementById("pie").innerHTML = `
    <p>© 2026 DevSolutions ISC | Servicios profesionales de tecnología</p>

    <div class="validadores">
        <a href="https://validator.w3.org/" target="_blank">
            <img src="img/validador-html.png" alt="Valid HTML">
        </a>

        <a href="https://jigsaw.w3.org/css-validator/" target="_blank">
            <img src="img/validador-css.png" alt="Valid CSS">
        </a>
    </div>
`;

const contenedor = document.getElementById("contenedor-servicios");

if (contenedor) {
    servicios.forEach(servicio => {
        const tarjeta = document.createElement("div");
        tarjeta.classList.add("servicio");

        if (servicio.premium) {
            tarjeta.classList.add("alto");
        } else {
            tarjeta.classList.add("bajo");
        }

        tarjeta.innerHTML = `
            <img src="${servicio.imagen}" alt="${servicio.nombre}">
            <div class="contenido">
                <h2>${servicio.nombre}</h2>
                <p>${servicio.descripcion}</p>
                <p><strong>Tiempo estimado:</strong> ${servicio.tiempo}</p>
                <p><strong>Precio promedio:</strong> ${servicio.precio}</p>
            </div>
        `;

        contenedor.appendChild(tarjeta);
    });
}