// EFEITO DE DIGITAÇÃO

const texto = [
    "Desenvolvedor Python",
    "Estudante de Segurança da Informação",
    "Futuro Pentester",
    "Apaixonado por Linux"
];

let indiceTexto = 0;
let indiceLetra = 0;
let apagando = false;

const digitando = document.getElementById("digitando");

function efeitoDigitacao() {

    const palavra = texto[indiceTexto];

    if (!apagando) {

        digitando.textContent = palavra.substring(0, indiceLetra);

        indiceLetra++;

        if (indiceLetra > palavra.length) {
            apagando = true;
            setTimeout(efeitoDigitacao, 1500);
            return;
        }

    } else {

        digitando.textContent = palavra.substring(0, indiceLetra);

        indiceLetra--;

        if (indiceLetra < 0) {
            apagando = false;
            indiceTexto++;

            if (indiceTexto >= texto.length) {
                indiceTexto = 0;
            }
        }

    }

    setTimeout(efeitoDigitacao, apagando ? 50 : 100);
}

efeitoDigitacao();



// BOTÃO VOLTAR AO TOPO


const topo = document.getElementById("topo");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {
        topo.style.display = "block";
    } else {
        topo.style.display = "none";
    }

});

topo.style.display = "none";

topo.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// MODO ESCURO / CLARO


const botaoTema = document.getElementById("modoEscuro");

let escuro = true;

botaoTema.addEventListener("click", () => {

    if (escuro) {

        document.body.style.background = "#f4f4f4";
        document.body.style.color = "#111";

        document.querySelector("header").style.background = "#ffffff";

        document.querySelector("footer").style.background = "#ffffff";
        document.querySelector("footer").style.color = "#111";

        document.querySelectorAll(".card").forEach(card => {
            card.style.background = "#ffffff";
            card.style.color = "#111";
        });

        document.querySelectorAll("input, textarea").forEach(campo => {
            campo.style.background = "#ffffff";
            campo.style.color = "#111";
            campo.style.border = "1px solid #ccc";
        });

        botaoTema.textContent = "☀️";

    } else {

        document.body.style.background = "#0f172a";
        document.body.style.color = "#fff";

        document.querySelector("header").style.background = "#111827";

        document.querySelector("footer").style.background = "#111827";
        document.querySelector("footer").style.color = "#fff";

        document.querySelectorAll(".card").forEach(card => {
            card.style.background = "#1e293b";
            card.style.color = "#fff";
        });

        document.querySelectorAll("input, textarea").forEach(campo => {
            campo.style.background = "#1e293b";
            campo.style.color = "#fff";
            campo.style.border = "none";
        });

        botaoTema.textContent = "🌙";

    }

    escuro = !escuro;

});



// ANIMAÇÃO AO ROLAR A PÁGINA

const secoes = document.querySelectorAll("section");

secoes.forEach(secao => {

    secao.style.opacity = "0";
    secao.style.transform = "translateY(40px)";
    secao.style.transition = "1s";

});

function mostrarSecoes() {

    secoes.forEach(secao => {

        const topoJanela = window.innerHeight;

        if (secao.getBoundingClientRect().top < topoJanela - 100) {

            secao.style.opacity = "1";
            secao.style.transform = "translateY(0)";

        }

    });

}

window.addEventListener("scroll", mostrarSecoes);

mostrarSecoes();