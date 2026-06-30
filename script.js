
const html = document.querySelector('html');
const timer = document.getElementById('timer');
const img = document.querySelector('.app__image');
const title = document.querySelector('.app__title');
const imgPlayPauseBt = document.querySelector('.app__card-primary-butto-icon');
const musicaFocoInput = document.getElementById('alternar-musica');
const focoBt = document.querySelector('.app__card-button--foco');
const CurtoBt = document.querySelector('.app__card-button--curto');
const LongoBt = document.querySelector('.app__card-button--longo');
const startPauseBt = document.getElementById('start-pause');
const comecarPausarBt = document.querySelector('#start-pause span');
const tempoNaTela = document.getElementById('timer');

const audioTempoFinalizado = new Audio('./sons/beep.mp3');
const audioPlay = new Audio('./sons/play.wav');
const audioPause = new Audio('./sons/pause.mp3');


const musica = new Audio('./sons/luna-rise-part-one.mp3');
musica.loop = true;

let tempoDecorridoEmSegundos = 1500
let intervaloId = null

function destaqueBotao() {
    focoBt.classList.remove('active');
    CurtoBt.classList.remove('active');
    LongoBt.classList.remove('active');
}

musicaFocoInput.addEventListener('change', () => {
    if (musica.paused) {
        musica.play();
    } else {
        musica.pause();
    }
});

focoBt.addEventListener('click', () => {
    html.setAttribute('data-contexto', 'foco');
    tempoDecorridoEmSegundos = 1500
     mostrarTempo()
    title.innerHTML = 'Otimize sua produtividade,<br><strong class="app__title-strong">mergulhe no que importa.</strong>';
    img.setAttribute('src', './imagens/foco.png');
    destaqueBotao();
    focoBt.classList.add('active');
});

CurtoBt.addEventListener('click', () => {
    html.setAttribute('data-contexto', 'descanso-curto');
    tempoDecorridoEmSegundos = 300;
    mostrarTempo()
    title.innerHTML = 'Que tal dar uma respirada?<br><strong class="app__title-strong">Faça uma pausa curta!</strong>';   
    img.setAttribute('src', './imagens/descanso-curto.png');
    destaqueBotao();
    CurtoBt.classList.add('active');
}); 

LongoBt.addEventListener('click', () => {
    html.setAttribute('data-contexto', 'descanso-longo');
    tempoDecorridoEmSegundos = 900;
    mostrarTempo()
    title.innerHTML = 'Hora de voltar à superfície.?<br><strong class="app__title-strong">Faça uma pausa longa.</strong>';
    img.setAttribute('src', './imagens/descanso-longo.png');
    destaqueBotao();
    LongoBt.classList.add('active');

}); 

// --------------------------------------------------//


const contagemRegressiva = () => {
    if(tempoDecorridoEmSegundos <= 0){
        audioTempoFinalizado.play();
        alert ('Tempo finalizado!')
        zerar()
        return
    }
    tempoDecorridoEmSegundos  -= 1  
    mostrarTempo()
}

startPauseBt.addEventListener('click', iniciarOuPausar)

function iniciarOuPausar () {
    if(intervaloId){
        audioPause.play();
        imgPlayPauseBt.setAttribute('src', './imagens/play_arrow.png');
        zerar()
        return
    }
    audioPlay.play();
    intervaloId = setInterval(contagemRegressiva, 1000)
    comecarPausarBt.textContent = "Pausar"
    imgPlayPauseBt.setAttribute('src', './imagens/pause.png');
}

function zerar () {
    clearInterval(intervaloId)
    intervaloId = null
        comecarPausarBt.textContent = "Começar"

}

function mostrarTempo () {
    const tempo = new Date(tempoDecorridoEmSegundos * 1000);
    
    const tempoFormatado = tempo.toLocaleTimeString('pt-BR', {
        minute: '2-digit',
        second: '2-digit'
    });
    
    tempoNaTela.innerHTML = `${tempoFormatado}`;
}

    mostrarTempo()
