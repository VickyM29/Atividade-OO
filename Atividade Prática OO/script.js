// ===============================
// CLASSE USUARIO
// ===============================

// Classe = molde para criar objetos do tipo Usuario
class Usuario {

  // Constructor é executado automaticamente quando usamos "new Usuario()"
  constructor(nome, idade, foto) {

    // Atributos do objeto
    this.nome = nome;           // Armazena o nome
    this.idade = idade;         // Armazena a idade
    this.foto = foto;           // Armazena a imagem em Base64
  }

  // Método interno da classe
  // Responsável por gerar o HTML do card do usuário
  gerarCard() {
    return `
      <div class="card">
        <img src="${this.foto}">
        <h3>${this.nome}</h3>
        <p>${this.idade} anos</p>
        <button id="editar" onclick="editar()">Editar</button>
        <button id="excluir" onclick="excluir()">Excluir</button>
      </div>
    `;
  }
}

// ===============================
// VARIÁVEIS GLOBAIS
// ===============================

// Array que armazenará todos os usuários cadastrados
let usuarios = [];

// Armazena a foto capturada temporariamente
let fotoAtual = "";

// ===============================
// CÂMERA (API getUserMedia)
// ===============================

// Função que ativa a câmera do usuário
function ativarCamera() {

  // Solicita acesso à câmera
  navigator.mediaDevices.getUserMedia({ video: true })

    // Se o usuário permitir
    .then(stream => {
      // Conecta o vídeo capturado ao elemento <video>
      document.getElementById("video").srcObject = stream;
    })

    // Se o usuário negar
    .catch(() => {
      alert("Permissão de câmera negada.");
    });
}


// Função que captura uma foto do vídeo
function capturarFoto() {

  let video = document.getElementById("video");
  let canvas = document.getElementById("canvas");
  let context = canvas.getContext("2d");

  // Ajusta tamanho do canvas ao tamanho real do vídeo
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;

  // Desenha o frame do vídeo dentro do canvas
  context.drawImage(video, 0, 0);

  // Converte a imagem do canvas em Base64
  fotoAtual = canvas.toDataURL("image/png");

  // Mostra a imagem capturada na área de drag
  let dragArea = document.getElementById("dragArea");
  dragArea.innerHTML = `<img src="${fotoAtual}" width="100">`;
}

// ===============================
// CADASTRO
// ===============================

// Função chamada ao clicar em "Cadastrar"
function cadastrar() {

  // Pega valores digitados
  let nome = document.getElementById("nome").value;
  let idade = document.getElementById("idade").value;
  let erroNome = document.getElementById("erroNome");
  let erroIdade = document.getElementById("erroIdade");
  let erroDuplicado = document.getElementById("erroDuplicado");

  // Validação do nome (mínimo 3 caracteres)
  if(nome.length < 3){
    erroNome.style.display = "block";
    erroDuplicado.style.display = "none";
    return; // Impede cadastro
  } else {
    erroNome.style.display = "none";
  }

  // Validação da idade (maior que zero)
  if(idade <= 0){
    erroIdade.style.display = "block";
    return; // Impede cadastro
  } else {
    erroIdade.style.display = "none";
  }

  // Validação de nome duplicado
  if(usuarios.some(u => u.nome.toLowerCase() === nome.toLowerCase())){
    erroDuplicado.style.display = "block";
    return; // Impede cadastro
  } else {
    erroDuplicado.style.display = "none";
  }

  // Validação básica
  if(!nome || !idade || !fotoAtual){
    alert("Preencha todos os campos, capture a foto.");
    return; // Interrompe execução
  }

  // Cria objeto a partir da classe Usuario
  let usuario = new Usuario(
    nome,
    idade,
    fotoAtual,
  );

  // Adiciona no array
  usuarios.push(usuario);

  // Atualiza tela
  atualizarLista();

  // Limpa campos
  document.getElementById("nome").value="";
  document.getElementById("idade").value="";
  fotoAtual="";
  document.getElementById("editar").value="";
  document.getElementById("excluir").value="";
  document.getElementById("dragArea").innerHTML="Arraste a foto capturada aqui";
}

// ===============================
// VALIDAÇÃO DE IDADE EM TEMPO REAL
// ===============================

function validarIdade() {
  let idade = document.getElementById("idade").value;
  let erroIdade = document.getElementById("erroIdade");

  if (idade <= 0) {
    erroIdade.style.display = "block";
  } else {
    erroIdade.style.display = "none";
  }
}


// ===============================
// ATUALIZAR LISTA DE USUÁRIOS
// ===============================

function atualizarLista(){

  let lista = document.getElementById("listaUsuarios");
  let contador = document.getElementById("contador");

  // Limpa lista antes de redesenhar
  lista.innerHTML="";

  // Para cada usuário do array
  usuarios.forEach(u=>{

    // Adiciona o card gerado pela classe
    lista.innerHTML += u.gerarCard();
  });

  // Atualiza o contador
  contador.innerHTML = `Total: ${usuarios.length} usuário${usuarios.length !== 1 ? 's' : ''}`;
}

// Ordenar por idade
function ordenarporidade(){
  usuarios.sort((a, b) => a.idade - b.idade);
  atualizarLista();
}

function editar(){
  editarUsuario = prompt("Digite o nome do usuário que deseja editar:");
  let usuarioEncontrado = usuarios.find(u => u.nome === editarUsuario);
  if (usuarioEncontrado) {
    let novoNome = prompt("Digite o novo nome:");
    let novaIdade = prompt("Digite a nova idade:");
    usuarioEncontrado.nome = novoNome;
    usuarioEncontrado.idade = novaIdade;
    atualizarLista();
  } else {
    alert("Usuário não encontrado.");
  }
}

function excluir(){
  excluirUsuario = prompt("Digite o nome do usuário que deseja excluir:");
  let index = usuarios.findIndex(u => u.nome === excluirUsuario);
  if (index !== -1) {
    usuarios.splice(index, 1);
    atualizarLista();
  } else {
    alert("Usuário não encontrado.");
  }
}

function filtrarPorNome() {
  let filtro = document.getElementById("filtrar nome").value.toLowerCase();
  let lista = document.getElementById("listaUsuarios");
  lista.innerHTML = "";
  usuarios.forEach(u => {
    if (u.nome.toLowerCase().includes(filtro)) {
      lista.innerHTML += u.gerarCard();
    }
  });
}

function  alternarTema() {
  let body = document.body;
  body.classList.toggle("dark-mode");
}

function limparTodos() {
  // Limpa o array de usuários
  usuarios = [];
  
  // Atualiza a lista na tela
  atualizarLista();
  
  // Limpa os campos do formulário
  document.getElementById("nome").value = "";
  document.getElementById("idade").value = "";
  
  // Limpa a foto atual
  fotoAtual = "";
  
  // Reseta a área de drag
  document.getElementById("dragArea").innerHTML = "Arraste a foto capturada aqui";
  
  // Limpa o campo de filtro
  document.getElementById("filtrar nome").value = "";
}

// ==========================================
// ESTATÍSTICAS
// ==========================================
function atualizarEstatisticas(){
  let total = usuarios.length;
  let mediaIdade = total > 0 ? (usuarios.reduce((sum, u) => sum + parseInt(u.idade), 0) / total).toFixed(2) : 0;
  let maiorIdade = total > 0 ? Math.max(...usuarios.map(u => parseInt(u.idade))) : 0;
  let menorIdade = total > 0 ? Math.min(...usuarios.map(u => parseInt(u.idade))) : 0;
  document.getElementById('estatisticas').innerHTML = `
    <span>Total: ${total}</span> |
    <span>Média Idade: ${mediaIdade}</span> |
    <span>Maior: ${maiorIdade}</span> |
    <span>Menor: ${menorIdade}</span>
    <button style="margin-left: 20px;" onclick="atualizarEstatisticas()">Atualizar Estatísticas</button>
  `;
}

// Chama atualizarEstatisticas toda vez que a lista de usuários for atualizada
setInterval(atualizarEstatisticas, 100); // Verifica a cada 100ms
