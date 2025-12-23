const imagenPrincipal = document.querySelector('.imagen-principal');
const imagenesThumbnails = document.querySelectorAll('.thumbnail');
console.log('Imagen principal seleccionada:', imagenPrincipal.src);
console.log('Thumbnails encontrados:', imagenesThumbnails); 
imagenesThumbnails.forEach(thumbnail => {
    thumbnail.addEventListener('click', () => {
        const nuevaSrc = thumbnail.src;
        console.log('nuevaSrc',nuevaSrc)
        console.log('Thumbnail clicked:', nuevaSrc);
       // imagenPrincipal.src = nuevaSrc;
        imagenPrincipal.src = nuevaSrc.src;
        imagenPrincipal.alt = thumbnail.alt;
        const pieDeFotoExistente = document.getElementById('pie-de-foto');

        if (pieDeFotoExistente) {
                pieDeFotoExistente.remove();
            }
            const pieDeFoto = document.createElement('p');
            pieDeFoto.id = 'pie-de-foto';
            pieDeFoto.textContent = thumbnail.alt;
            imagenPrincipal.parentNode.appendChild(pieDeFoto);
            console.log(`Imagen cambiada a: ${nuevaSrc}, con pie de foto: ${pieDeFoto.textContent}`);
    });
}); 

