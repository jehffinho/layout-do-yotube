window.onload = function() {
    
    let idade = prompt("Quantos anos você tem?");

  
    if (idade === null || idade === "" || parseInt(idade) < 18) {
        alert("Acesso negado. Você precisa ter mais de 18 anos.");
        window.location.href = "https://google.com";
    } else {
        alert("Acesso liberado! Bem-vindo.");
    }
}



const principal = document.querySelector('.video-1');
const infoPrincipal = document.querySelector('.video-principal .informacoes');

const relacionados = document.querySelectorAll('.videos-relacionados .video video');



relacionados.forEach(videoClicado => {
    videoClicado.addEventListener('click', function() {
       
        const srcAntigo = principal.src;
        principal.src = this.src;
        this.src = srcAntigo;

        
        const divInfoClicada = this.parentElement.querySelector('.informacoes');
        
     
        const h1Principal = infoPrincipal.querySelector('h1');
        const descPrincipal = infoPrincipal.querySelector('.descricao-principal');

     
        const h2Relacionado = divInfoClicada.querySelector('.titulo');
        const pRelacionado = divInfoClicada.querySelector('p:nth-of-type(2)'); 

       
        const tituloTemp = h1Principal.innerText;
        const descTemp = descPrincipal.innerText;

        h1Principal.innerText = h2Relacionado.innerText;
        descPrincipal.innerText = pRelacionado.innerText;

        h2Relacionado.innerText = tituloTemp;
        pRelacionado.innerText = descTemp;

      
        principal.play();
    })
})






