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

const containersRelacionados = document.querySelectorAll('.videos-relacionados .video');

containersRelacionados.forEach(container => {
    container.addEventListener('click', function() {

        const videoClicado = this.querySelector('video');
        const divInfoClicada = this.querySelector('.informacoes');
        
        if (!videoClicado || !divInfoClicada) return; 
    
        const srcAntigo = principal.src;
        principal.src = videoClicado.src;
        videoClicado.src = srcAntigo;

      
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

        
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});






