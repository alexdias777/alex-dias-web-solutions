
/*Mobile*/

const menuMobile = document.getElementById("menu-mobile");
const menu = document.getElementById("menu");

menuMobile.addEventListener("click", () => {

    menu.classList.toggle("active");

});


/*Recolhimneto do menu*/

const linksMenu = document.querySelectorAll("#menu a");

linksMenu.forEach(link => {

    link.addEventListener("click", () => {

        menu.classList.remove("active");

    });

});


/*Animação  estatísticas*/

const contadores = document.querySelectorAll(".contador");

function iniciarContador() {

    contadores.forEach(contador => {

        const valorFinal = parseInt(
            contador.getAttribute("data-target")
        );

        let valorAtual = 0;

        const incremento = Math.ceil(
            valorFinal / 100
        );

        const intervalo = setInterval(() => {

            valorAtual += incremento;

            if (valorAtual >= valorFinal) {

                contador.innerText = valorFinal;

                clearInterval(intervalo);

            } else {

                contador.innerText = valorAtual;

            }

        }, 20);

    });

}


/*Contadores*/

let contadorIniciado = false;

window.addEventListener("scroll", () => {

    const secaoEstatisticas =
        document.querySelector(".estatisticas");

    if (!secaoEstatisticas) return;

    const posicao =
        secaoEstatisticas.getBoundingClientRect();

    if (
        posicao.top < window.innerHeight &&
        !contadorIniciado
    ) {

        iniciarContador();

        contadorIniciado = true;

    }

});


/*FORMULÁRIO verificar depois integração EmailJS, PHP, Node.js ou API.*/


const formulario =
    document.getElementById("formulario");

if (formulario) {

    formulario.addEventListener("submit", (e) => {

        e.preventDefault();

        const nome =
            formulario.querySelector(
                'input[type="text"]'
            );

        const email =
            formulario.querySelector(
                'input[type="email"]'
            );

        if (
            nome.value.trim() === ""
        ) {

            alert(
                "Por favor, informe seu nome."
            );

            nome.focus();

            return;
        }

        if (
            email.value.trim() === ""
        ) {

            alert(
                "Por favor, informe seu e-mail."
            );

            email.focus();

            return;
        }

        alert(
            "Mensagem enviada com sucesso! Em breve entraremos em contato."
        );

        formulario.reset();

    });

}


/*Animação entrada*/

const elementosAnimados = document.querySelectorAll(

    ".card, .numero, .lista-diferenciais div, .sobre p"

);


/*
Esconde inicialmente os elementos.
*/

elementosAnimados.forEach(elemento => {

    elemento.style.opacity = "0";

    elemento.style.transform =
        "translateY(40px)";

    elemento.style.transition =
        "all 0.8s ease";

});


function animarElementos() {

    elementosAnimados.forEach(elemento => {

        const posicao =
            elemento.getBoundingClientRect();

        if (
            posicao.top <
            window.innerHeight - 100
        ) {

            elemento.style.opacity = "1";

            elemento.style.transform =
                "translateY(0)";

        }

    });

}

window.addEventListener(
    "scroll",
    animarElementos
);

window.addEventListener(
    "load",
    animarElementos
);


/*destaque men*/

const secoes =
    document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    let secaoAtual = "";

    secoes.forEach(secao => {

        const topo =
            secao.offsetTop - 150;

        const altura =
            secao.offsetHeight;

        if (

            window.scrollY >= topo &&
            window.scrollY < topo + altura

        ) {

            secaoAtual = secao.getAttribute("id");

        }

    });

    linksMenu.forEach(link => {

        link.classList.remove("menu-ativo");

        const href =
            link.getAttribute("href");

        if (href === "#" + secaoAtual) {

            link.classList.add(
                "menu-ativo"
            );

        }

    });

});


/*btn-topo"*/

const btnTopo =
    document.getElementById("btn-topo");

if (btnTopo) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 500) {

            btnTopo.style.display = "flex";

        } else {

            btnTopo.style.display = "none";

        }

    });

    btnTopo.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}


