const musica = document.getElementById("musica");
const musicaBtn = document.getElementById("musicaBtn");

musicaBtn.addEventListener("click", () => {
    if(musica.paused){
        musica.play();

        musicaBtn.innerHTML =
        '<i class="fa-solid fa-pause"></i> Pausar Música';

    }else{
        musica.pause();

        musicaBtn.innerHTML =
        '<i class="fa-solid fa-music"></i> Nossa Música';
    }
});


document.getElementById("favorito")
.addEventListener("click", () => {

    alert(
`❤️ Você já é a minha favorita para sempre.

Obrigado por cada momento ao meu lado.

Eu te amo muito, Paixao! ❤️`
    );

});


function abrirFoto(src){

    document.getElementById("modalFoto")
    .style.display = "block";

    document.getElementById("fotoGrande")
    .src = src;

}


function fecharFoto(){

    document.getElementById("modalFoto")
    .style.display = "none";

}


const mensagens = [
    {
        titulo: "❤️ Episódio 1",
        texto: "Você é a melhor parte dos meus dias."
    },

    {
        titulo: "🥰 Episódio 2",
        texto: "Obrigado por cada risada, cada abraço e cada momento que compartilhamos juntos."
    },

    {
        titulo: "🌹 Episódio 3",
        texto: "Meu lugar favorito sempre será ao seu lado, independentemente de onde estivermos."
    },

    {
        titulo: "🎬 Episódio 4",
        texto: "Espero continuar vivendo muitos capítulos dessa linda história com você."
    },

    {
        titulo: "💍 Episódio Final",
        texto: "E, se depender de mim, essa série nunca terá fim. Eu te amo muito, Paixão. ❤️"
    }
];

let episodioAtual = 0;

document.getElementById("continuar")
.addEventListener("click", () => {

    const caixa =
        document.getElementById("mensagemEspecial");

    const titulo =
        document.getElementById("tituloMensagem");

    const texto =
        document.getElementById("textoMensagem");

    titulo.textContent =
        mensagens[episodioAtual].titulo;

    texto.textContent =
        mensagens[episodioAtual].texto;

    caixa.style.display = "block";

    caixa.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    episodioAtual++;

    if(episodioAtual >= mensagens.length){
        episodioAtual = 0;
    }

});


document.getElementById("renovar")
.addEventListener("click", () => {

    alert(
`❤️ Assinatura renovada com sucesso!

Obrigado por fazer parte da minha vida.

Espero continuar assistindo essa história ao seu lado para sempre Paixâo!!! ❤️`
    );

});