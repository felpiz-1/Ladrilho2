const url = `https://picsum.photos/v2/list`;
const main = document.querySelector('main');
const header = document.querySelector('header');

    //criação de função assimcrona para buscar os dados da url
async function getDados(url) {
    const dados = await (await fetch(url)).json();
    //variavel para armazenar os dadados fetch
    //o primeiro "await" dentro dos parenteses aguarda o retorno da busca
    //o segundo "await" aguarda os dados serem transformados em JSON 
    //console.table(dados);
    filtrarDados(dados);
}

//inicia a função getDados e passa a variavel "url" como parametros de busca
getDados(url);

//função pra filtrar os endereços (url'l) das imagens recebidas
function filtrarDados (dados) {
    const urlIMG = dados.forEach((elemento) =>{
        inserirIMG(elemento.download_url);
    });
}

function estilizarMural() {
    header.className = "flex flex-row items-end justify-end gap-10 mr-10";
    main.classList.add("columns-3", "gap-5", "*:mt-5", "m-10",);
}

estilizarMural();

function inserirIMG(url){

    //cria o elemento img
    let img = document.createElement('img')
    //adiciona o valor da url recebida dentro da propriedade src
    img.src = url

    main.appendChild(img);
}