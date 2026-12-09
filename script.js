const gatos = document.querySelectorAll(".card");

const modal = document.getElementById("Modal");

const botaFechar = document.querySelector(".fechar");

const fotoPerfil = document.getElementById("fotoPerfil");
const nomePerfil = document.getElementById("nomePerfil");
const descricaoPerfil = document.getElementById("descricaoPerfil");
const curiosidadesPerfil = document.getElementById("curiosidadesPerfil");


const informacoesGatos = [

    {
        nome: "Mona",
        foto: "assets/mona2.jpeg",
        descricao: "Amor da minha vida",
        curiosidades: [
            "Rabugenta",
            " Dorminhoca",
            " Adoro brigar com meu irmão"
        ]
    },

    {
        nome: "Nani",
        foto: "assets/nani2.jpeg",
        descricao: "Meu Principe",
        curiosidades: [
            "Brincalhão",
            " Ama comer",
            " Odeio que minha irmã brigue comigo"
        ]
    }

];

gatos.forEach(function(gato, indice) {
    gato.addEventListener("click", function() {

        const informacao = informacoesGatos[indice];

        fotoPerfil.src = informacao.foto;
        nomePerfil.textContent = informacao.nome;
        descricaoPerfil.textContent = informacao.descricao;
        curiosidadesPerfil.textContent = informacao.curiosidades;

        modal.classList.add("ativo")
    });
});

botaFechar.addEventListener("click", function(){
    modal.classList.remove("ativo");
});



