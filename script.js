// script.js
// funcionalidades do site sobre Ilhavo

// mostra a data de hoje no footer
function mostrarData() {
  var hoje = new Date();
  var dataEl = document.getElementById("data-atual");
  if (dataEl) {
    dataEl.innerHTML = hoje.toLocaleDateString("pt-PT");
  }
}

mostrarData();

// contador de visitas usando localStorage
function contarVisitas() {
  let visitas = localStorage.getItem("visitas");

  if (visitas == null) {
    visitas = 0;
  }

  visitas = parseInt(visitas) + 1;
  localStorage.setItem("visitas", visitas);

  var contadorEl = document.getElementById("contador");
  if (contadorEl) {
    contadorEl.innerHTML = "Já visitaste esta página " + visitas + " vezes!";
  }
}

contarVisitas();

// validação simples do formulario de contacto
function validarFormulario() {
  var nome = document.getElementById("nome").value;
  var email = document.getElementById("email").value;
  var mensagem = document.getElementById("mensagem").value;

  if (nome == "" || email == "" || mensagem == "") {
    alert("Por favor preenche todos os campos!");
    return false;
  }

  // verificação básica do email (deveria ser melhor mas falta o @)
  if (email.indexOf(".") == -1) {
    alert("Por favor insere um email válido!");
    return false;
  }

  alert("Mensagem enviada com sucesso, " + nome + "! Em breve entraremos em contacto.");
  document.getElementById("formContacto").reset();
  return false; // não deixa o formulario submeter de verdade pois nao ha servidor
}

// menu responsivo para telemóvel
function toggleMenu() {
  var menu = document.getElementById("menuLista");
  if (menu.style.display === "block") {
    menu.style.display = "none";
  } else {
    menu.style.display = "block";
  }
}

// pequena galeria de imagens - troca a imagem grande quando se clica numa miniatura
function trocarImagem(src) {
  var imagemGrande = document.getElementById("imagemPrincipal");
  imagemGrande.src = src;
}

// curiosidade aleatoria sobre Ilhavo (usado na pagina inicial)
var curiosidades = [
  "O Farol da Barra é o farol mais alto de Portugal, com 62 metros de altura.",
  "A fábrica da Vista Alegre foi fundada em 1824 e ainda hoje produz porcelana de luxo.",
  "Ílhavo tem quatro freguesias: Ílhavo, Gafanha da Nazaré, Gafanha da Encarnação e Gafanha do Carmo.",
  "O Navio Museu Santo André foi um antigo navio bacalhoeiro e agora pode ser visitado no Jardim Oudinot.",
  "Os Palheiros da Costa Nova são as casas listadas a preto e branco que tornaram a praia famosa."
];

function mostrarCuriosidade() {
  var indice = Math.floor(Math.random() * curiosidades.length);
  var el = document.getElementById("curiosidade");
  if (el) {
    el.innerHTML = curiosidades[indice];
  }
}