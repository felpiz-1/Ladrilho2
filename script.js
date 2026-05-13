const url = `https://picsum.photos/v2/list`;
const main = document.querySelector('main');
const header = document.querySelector('header');
const body = document.querySelector('body');
const escuro = document.querySelector('img');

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
        inserirIMG(elemento.download_url,elemento.author);
    });
}

function estilizarMural() {
    header.className = "flex flex-row items-end justify-end gap-10 m-10";
    main.classList.add("columns-1", "md:columns-2", "lg:columns-3", "gap-5", "*:mt-5", "m-10",);
    escuro.className = "size-16 hover:cursor-point hover:scale-125";
    body.className = "flex flex-col item-center justify-center transition px-5";
}

estilizarMural();

function inserirIMG(url, autor){

    //cria o elemento da div
    let div = document.createElement("div");
    //cria o lemento de texto 
    let txt = document.createElement("p")
    //cria o elemento img
    let img = document.createElement('img')

    //adiciona o valor da url recebida dentro da propriedade src
    img.src = url
    txt.innerText = autor;
    div.appendChild(img);
    div.appendChild(txt)
    div.className = "grid text-center sepie";
    

    main.appendChild(div);
}

function alterarModo() {
    escuro.addEventListener ('click', ()=>{
    body.classList.toggle("tema-dark");

    if(body.classList.contains("tema-dark")){
        escuro.classList.add("invert");
        escuro.src = "./img/sun-solid-full.svg";
    }else{
        escuro.classList.remove("invent");
        escuro.src = "./img/moon-solid-full.svg";
    }
    });
}

alterarModo()

// escuro.addEventListener('click', ()=>{
//     body.classList.toggle("bg-slate-900");
//     escuro.src = "./img/sun-solid-full.svg"

    
// });

// claro.addEventListener('click', ()=>{
//     body.classList.toggle("bg-")
// })