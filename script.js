// Array com as fotos reais da sua pasta 'imagens'
const listaEspacos = [
    {
        imagem: "imagens/salao.jpg", // Certifique-se de que este é o salão social ou mini salão
        legenda: "Salão Principal - Amplo espaço para festas e eventos."
    },
    {
        imagem: "imagens/casarao.jpg",
        legenda: "Casarão - Charme e tradição para o seu evento."
    },
    {
        imagem: "imagens/salao_1.jpg",
        legenda: "Salão - Perfeito para reuniões e comemorações menores."
    },
    {
        imagem: "imagens/salao_2.jpeg", // Atenção ao .jpeg aqui
        legenda: "Área Gourmet e Churrasqueira dos Salões."
    },
    {
        imagem: "imagens/piscina.jpeg", // Atenção ao .jpeg aqui
        legenda: "Área da Piscina Infantil."
    },
    {
        imagem: "imagens/piscinas.jpeg", // Atenção ao .jpeg aqui
        legenda: "Piscina com Tobogã."
    }
];

let indiceAtual = 0;
const imgElement = document.getElementById("fotoEspaco");
const legendaElement = document.getElementById("legendaEspaco");

// Função para mudar a foto do carrossel
function alternarFotos() {
    indiceAtual++;
    if (indiceAtual >= listaEspacos.length) {
        indiceAtual = 0; // Volta para a primeira foto
    }
    
    // Atualiza a imagem
    imgElement.src = listaEspacos[indiceAtual].imagem;

    // Garante que a legenda apareça e atualiza o texto
    legendaElement.style.display = "block"; 
    legendaElement.innerText = listaEspacos[indiceAtual].legenda;

    // Ajuste extra para a sua imagem de folder (indice 0) não ser cortada
if (indiceAtual === 0) {
        // Se você quer que o FOLDER preencha tudo (mesmo que corte um tiquinho das bordas)
        imgElement.style.objectFit = "cover"; 
        legendaElement.style.display = "block";
    } else {
        imgElement.style.objectFit = "cover";
        legendaElement.style.display = "block";
    }
}

// Troca de foto a cada 3 segundos
setInterval(alternarFotos, 3000);

// Lógica dos botões de ação da Home
document.getElementById("btnReservar").addEventListener("click", () => {
    alert("Indo para a tela de identificação...");
});

document.getElementById("btnLoginAtalho").addEventListener("click", () => {
    alert("Indo para a tela de login...");
});
// Lógica dos botões de ação da Home
document.getElementById("btnReservar").addEventListener("click", () => {
    alert("Indo para a tela de identificação...");
});

document.getElementById("btnLoginAtalho").addEventListener("click", () => {
    alert("Indo para a tela de login...");
});

// Selecionando os elementos do Menu
const btnMenu = document.getElementById("btnMenu");
const menuLateral = document.getElementById("menuLateral");
const btnFecharMenu = document.getElementById("btnFecharMenu");
const overlayMenu = document.getElementById("overlayMenu");

// Função para Abrir o Menu
function abrirMenu() {
    menuLateral.classList.add("aberto");
    overlayMenu.classList.add("visivel");
}

// Função para Fechar o Menu
function fecharMenu() {
    menuLateral.classList.remove("aberto");
    overlayMenu.classList.remove("visivel");
}

// Eventos para abrir e fechar
btnMenu.addEventListener("click", abrirMenu);
btnFecharMenu.addEventListener("click", fecharMenu);
overlayMenu.addEventListener("click", fecharMenu); // Fecha se clicar fora do menu

// Configurando ações para os links do menu (por enquanto alertas)
document.getElementById("menuLinkLogin").addEventListener("click", (e) => {
    e.preventDefault(); // Impede a página de recarregar
    fecharMenu();
    alert("Indo para a tela de Login...");
});

document.getElementById("menuLinkReservas").addEventListener("click", (e) => {
    e.preventDefault();
    fecharMenu();
    alert("Você precisa fazer login para ver suas reservas.");
});
