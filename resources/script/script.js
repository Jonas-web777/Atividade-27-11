//requisição de dados usando metodo GET
async function load(){
    const endpoint = await fetch("https://api.tvmaze.com/shows")
    return await endpoint.json();
}

let  dados = await load();

console.log(dados[0].type)

let body = document.querySelector("body")

dados.forEach(element => {
    body.innerHTML += `
    <div class="container">
    <h1>${element.name}<h1>
    <h2>Séries ${element.language}</h2>
    <img src="${element.image.medium}">
    <p> ${element.summary}</p>

    </div>
    `
});