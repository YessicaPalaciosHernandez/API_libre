const API_KEY= 'PstTr45JREq5QZYFTszd1UAqgIMEWzZG';
const urlApi = 'https://app.ticketmaster.com/discovery/v2';

// Función para buscar artistas por nombre
const buscarArtistas = () => {
    const nombreArtista = document.getElementById('campo-busqueda').value.trim();

    if (!nombreArtista) {
        alert('Por favor escribe el nombre de un artista');
        return;
    }
    
    document.getElementById('contenedor-artistas').innerHTML = '';
    document.getElementById('sin-resultados').style.display = 'none';
    const urlCompleta = `${urlApi}/attractions.json?apikey=${API_KEY}&keyword=${nombreArtista}&classificationName=music&size=20`;

    fetch(urlCompleta)
        .then(respuesta => respuesta.json()) 
        .then(datos => {
            if (datos._embedded && datos._embedded.attractions) {
                const artistas = datos._embedded.attractions;
                
                console.log("Artistas encontrados:", artistas); 
               
                mostrarArtistas(artistas);
            } else {
                document.getElementById('sin-resultados').style.display = 'block';
            }
        })
        .catch(error => {
            console.error("Error al buscar artistas:", error);
            alert("Hubo un error al cargar los datos. Revisa la consola y verifica tu API Key.");
        });
}

// Función encargada de crear las tarjetas de artistas
const mostrarArtistas = (artistas) => {
    const contenedor = document.getElementById('contenedor-artistas');
    contenedor.innerHTML = '';

    artistas.forEach(artista => {
        const tarjeta = document.createElement('div');

        tarjeta.classList.add('tarjeta-artista');
      
        const imagen = artista.images && artista.images[0] 
            ? artista.images[0].url 
            : 'https://via.placeholder.com/300x300?text=Sin+Imagen';
        const genero = artista.classifications && artista.classifications[0] && artista.classifications[0].genre
            ? artista.classifications[0].genre.name
            : 'Música';
        tarjeta.innerHTML = `
            <img src="${imagen}" alt="${artista.name}">
            <div class="contenido-tarjeta">
                <h3 class="titulo-artista">${artista.name}</h3>
                <span class="genero-artista">${genero}</span>
            </div>
        `;
        tarjeta.onclick = () => verDetalles(artista.id);
        contenedor.appendChild(tarjeta);
    });
}

// Función para obtener y mostrar detalles completos de un artista
const verDetalles = (idArtista) => {
    const urlDetalles = `${urlApi}/attractions/${idArtista}.json?apikey=${API_KEY}`;

    fetch(urlDetalles)
        .then(respuesta => respuesta.json())
        .then(artista => {
            console.log("Detalles del artista:", artista); 
            mostrarVentana(artista);
        })
        .catch(error => {
            console.error("Error al obtener detalles:", error);
            alert("Error al cargar los detalles del artista");
        });
}


// Función que muestra la información detallada en una ventana emergente
const mostrarVentana = (artista) => {
    const ventana = document.getElementById('ventana-detalles');
    const infoArtista = document.getElementById('info-artista');
    
    const imagen = artista.images && artista.images[0] 
        ? artista.images[0].url 
        : 'https://via.placeholder.com/600x400?text=Sin+Imagen';

    const generos = artista.classifications
        ? artista.classifications.map(c => c.genre?.name).filter(Boolean).join(', ')
        : 'No disponible';
    
    const subGeneros = artista.classifications
        ? artista.classifications.map(c => c.subGenre?.name).filter(Boolean).join(', ')
        : 'No disponible';
    
    const enlaceTicketmaster = artista.url || '#';

    infoArtista.innerHTML = `
        <img src="${imagen}" alt="${artista.name}" class="imagen-grande">
        <h2 class="nombre-grande">${artista.name}</h2>
        
        <div class="informacion-detallada">
            <p><strong>Género:</strong> ${generos}</p>
            <p><strong>Subgénero:</strong> ${subGeneros}</p>
        </div>
        
        <a href="${enlaceTicketmaster}" target="_blank" class="boton-ticketmaster">
            Ver en Ticketmaster 🎫
        </a>
    `;
    ventana.style.display = 'flex';
}

const cerrarVentana = () => {
    document.getElementById('ventana-detalles').style.display = 'none';
}

window.onclick = (evento) => {
    const ventana = document.getElementById('ventana-detalles');
    if (evento.target === ventana) {
        cerrarVentana();
    }
}
