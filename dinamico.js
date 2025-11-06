const menuContainer = document.getElementById("menu");
const contenido = document.getElementById("contenido");

fetch("menu.json")
    .then(res => res.json())
    .then(data => {
        const menu = crearMenu(data);
        menuContainer.appendChild(menu);
    })
    .catch(err => console.error("Error al cargar el menú:", err));

function crearMenu(datos) {
    const ul = document.createElement("ul");

    datos.forEach(item => {
        const li = document.createElement("li");
        const enlace = document.createElement("a");
        enlace.href = "#";
        enlace.textContent = item.titulo;

        if (item.clase) li.classList.add(item.clase);

        if (item.icono) {
            const icono = document.createElement("i");
            icono.className = item.icono;
            enlace.prepend(icono);
            icono.style.marginRight = "8px";
        }

        enlace.addEventListener("click", e => {
            e.preventDefault();
            if (item.contenido) contenido.innerHTML = item.contenido;
        });

        li.appendChild(enlace);

        if (item.submenus) {
            const subUl = crearMenu(item.submenus);
            li.appendChild(subUl);
        }

        ul.appendChild(li);
    });

    return ul;
}