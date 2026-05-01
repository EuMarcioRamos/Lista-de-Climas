const nomeCidade = document.querySelector("#inputCidade");
const btnAdicionar = document.querySelector(".btn-add");
const cidadeInput = document.querySelector("#inputCidade")
const listaCidades = document.querySelector("#lista");
const erroMsg = document.querySelector("#erroMsg");
const CidadesContador = document.querySelector(".CidadesContador");
const btnLimpar = document.querySelector(".btn-clear");
const inputBusca = document.querySelector("#inputBusca");

cidades = [];

function atualizarContador(){
    CidadesContador.innerText = cidades.length;
}

function renderizarCidades(){
    listaCidades.innerHTML = "";
    let cidadesRenderizadas = cidades;
    let busca = inputBusca.value.toLowerCase()

    if(busca != ""){
        cidadesRenderizadas = cidades.filter(function(cidade){
            return cidade.nome.toLowerCase().includes(busca);
        })
    }

    for (let i = 0; i < cidadesRenderizadas.length; i++){
        const cidadeSelecionada = cidadesRenderizadas[i];

        const li = document.createElement("li");
        li.classList.add("item");
        const pNome = document.createElement("p");
        pNome.classList.add("item-nome");
        pNome.innerText = cidadeSelecionada.nome
        const itemInfo = document.createElement("div");
        itemInfo.classList.add("item-info");

        listaCidades.appendChild(li);
        li.appendChild(pNome);
        li.appendChild(itemInfo);

        // CARREGA A TEMPRATURA ATUAL
        const cardTempAtual = document.createElement("div");
        cardTempAtual.classList.add("card-temp-atual");
        const pTempAtual = document.createElement("p");
        pTempAtual.classList.add("clima-temp-atual");
        pTempAtual.innerText = "Temperatura"
        const pGrausAtual = document.createElement("p");
        pGrausAtual.classList.add("graus-atual")
        pGrausAtual.innerText = `${cidadeSelecionada.temp} Cº`;

        itemInfo.appendChild(cardTempAtual);
        cardTempAtual.appendChild(pTempAtual);
        cardTempAtual.appendChild(pGrausAtual);


        // CARREGA A TEMPERATURA MAXIMA
        const cardTempMax = document.createElement("div");
        cardTempMax.classList.add("card-temp-max");
        const pTempMax = document.createElement("p");
        pTempMax.classList.add("clima-temp-max");
        pTempMax.innerText = "Temp Max"
        const pGrausMax = document.createElement("p");
        pGrausMax.classList.add("graus-max")
        pGrausMax.innerText = `${cidadeSelecionada.tempMax} Cº`;

        itemInfo.appendChild(cardTempMax);
        cardTempMax.appendChild(pTempMax);
        cardTempMax.appendChild(pGrausMax);


        // CARREGA A TEMPERATURA MINIMA
        const cardTempMin = document.createElement("div");
        cardTempMin.classList.add("card-temp-min");
        const pTempMin = document.createElement("p");
        pTempMin.classList.add("clima-temp-min");
        pTempMin.innerText = "Temp Min"
        const pGrausMin = document.createElement("p");
        pGrausMin.classList.add("graus-min")
        pGrausMin.innerText = `${cidadeSelecionada.tempMin} Cº`;

        itemInfo.appendChild(cardTempMin);
        cardTempMin.appendChild(pTempMin);
        cardTempMin.appendChild(pGrausMin);


        // CARREGA ICONI
        const cardTempIcon = document.createElement("div");
        cardTempIcon.classList.add("card-temp-icon");
        const pTempIcon = document.createElement("p");
        pTempIcon.classList.add("clima-temp-icon");
        pTempIcon.innerText = "Clima"
        const imgIcon = document.createElement("img");
        imgIcon.src = `http://openweathermap.org/img/wn/${cidadeSelecionada.icon}@2x.png`

        itemInfo.appendChild(cardTempIcon);
        cardTempIcon.appendChild(pTempIcon);
        cardTempIcon.appendChild(imgIcon)  
    }

    //CARREGAR NUMERO TOTAL CIDADES
    atualizarContador();
};

btnAdicionar.addEventListener("click", async function (){
    const textoCidade = cidadeInput.value.trim();
    let jaExiste = false;

    

    let url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURI(textoCidade)}&appid=4b869f9ea5709c4c306cc5aaf0030890&units=metric&lang=pt_br`; 
    let resultado = await fetch(url);
    let json = await resultado.json();


    if(json.cod === 200){

        for(let i = 0; i < cidades.length; i++){
        if(json.name === cidades[i].nome){
            jaExiste = true;
            break
        }
    }
        if(!jaExiste){
            const infoCidade = {
                nome: json.name,
                country: json.sys.country,
                temp: json.main.temp,
                tempMax: json.main.temp_max,
                tempMin: json.main.temp_min,
                icon: json.weather[0].icon
            }

            cidades.push(infoCidade);
            renderizarCidades();

        }else{
            erroMsg.innerText = "Cidade ja existente";
            cidadeInput.value = "";
        }

    } else {
        erroMsg.innerText = "Opção invalida ou Cidade não encontrada";
        cidadeInput.value = "";
    }
    cidadeInput.value = "";
});

btnLimpar.addEventListener("click", function(){
    const limpar = confirm("Tem certeza que deseja limpar as cidades?");

    if(limpar){
        cidades = [];
        renderizarCidades();
    }

})

inputBusca.addEventListener("input", function(){
    renderizarCidades();
})

renderizarCidades();

