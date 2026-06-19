function verificarIntento() {
    let numeroDeUsuario = parseInt(document.querySelector('.container__input').value);
    
    if (numeroDeUsuario === 5) {
        alert('¡Acertaste!');
    } else {
        alert('No acertaste, intenta de nuevo');
    }
}