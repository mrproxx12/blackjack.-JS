
(() => {
let baraja = [];
let tipos = ['T', 'C', 'E', 'D'];
let especiales = ['j', 'Q', 'K', 'A']
let puntosJugador = 0;
let puntosComputadora = 0;

//referencias de html
const btnPedir = document.querySelector('#btnPedir'),
 btnDetener = document.querySelector('#btnDetener'),
 spanPuntos = document.querySelectorAll('.spanPuntos'),
 divCartasJugador = document.querySelector('#turnoJugador'),
 divCartasComputadora = document.querySelector('#turnoComputadora'),
 btnNuevo = document.querySelector('#btnNuevo');

 btnPedir.disabled = true;
 btnDetener.disabled = true;

const inicializarJuego = () => {
    crearBaraja();
}


const crearBaraja = () => {
    for(let i  = 2; i <= 10; i++){
        for(let tipo of tipos) {
            baraja.push(i + tipo)
        }
    }

    for(let tipo of tipos){
        for(let especial of especiales){
            baraja.push(especial + tipo)
        }
    }
    
    return _.shuffle(baraja);
}


const pedirCarta = () => {
    return baraja.pop();
} 

const valorCarta = (carta) => {
    let valor = carta.slice(0, -1);
    
    return( isNaN(valor)) ?
       ( valor === 'A' ? 11: 10) ? 11: 10
       :valor * 1;

}

const turnoComputadora = (puntosMinimos) => {
do {
let carta = pedirCarta();
    puntosComputadora = puntosComputadora + valorCarta(carta);

    const imgCarta = document.createElement('img');
    spanPuntos[1].innerText = puntosComputadora;
    imgCarta.src = `img/cartas/${carta}.png`
    imgCarta.classList.add('carta');
    divCartasComputadora.append(imgCarta);
}
while((puntosComputadora < puntosMinimos) && (puntosMinimos <= 21));

setTimeout(() => {
    if(puntosComputadora === puntosMinimos){
        alert('EMPATEEEE!!!')
    }
    else if(puntosComputadora > 21){
        alert('jugador gana')
    }
    else if(puntosMinimos > 21){
        alert('jaja te gano una pc')
    }
    else if(puntosMinimos > puntosComputadora){
        alert('el jugador gana')
    }
    else if(puntosComputadora > puntosMinimos){
        alert('jaja te gano una pc')
    }
}, 100);
    
}

btnPedir.addEventListener('click', () => {

    let carta = pedirCarta();
    puntosJugador = puntosJugador + valorCarta(carta);

    const imgCarta = document.createElement('img');
    spanPuntos[0].innerText = puntosJugador;
    imgCarta.src = `img/cartas/${carta}.png`
    imgCarta.classList.add('carta');
    divCartasJugador.append(imgCarta);

    if (puntosJugador > 21){
        btnPedir.disabled = true;
        turnoComputadora(puntosJugador);
        console.warn('gano la computadora')
    }
    else if(puntosJugador === 21){
        turnoComputadora();
        btnPedir.disabled = true;
        console.warn('empate')
    }
})

btnDetener.addEventListener('click', () => {
    turnoComputadora(puntosJugador);
    btnDetener.disabled = true; 
})

btnNuevo.addEventListener('click', () => {
    
    baraja = [];
    baraja = crearBaraja();

    puntosComputadora = 0;
    puntosJugador = 0;

    spanPuntos[0].innerText = 0;
    spanPuntos[1].innerText = 0;

    btnDetener.disabled = false;
    btnPedir.disabled = false;

    divCartasComputadora.innerHTML = '';
    divCartasJugador.innerHTML = '';
})

})()