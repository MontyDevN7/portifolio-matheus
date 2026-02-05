// 1. Criamos uma viariavel 'contador' para controlar 
// qual imagem deve aparecer
let contador = 1;

// 2. A função 'setInterval de 5000 milisegundos (5 segundos)
// Ele vai executar a 'proxImg' repetidamente a cada 5000 milisegundos
//5 (segundos)
setInterval(function() {
    proxImg();
},5000);

// 3. Esta é a função responsável por trocar as nossas imagens.
function proxImg(){
    //Toda vez que função, somamos +1 ao contador para ir para a próxima imagem.
    contador++;
    // Lógica de repetição
    // Como agora usamos 4 imagens, reiciciamos para 1 e o carrosel voltará
    // para o início (loop)
    if (contador > 4); {
        contador = 1;
    }

    // MANIPULAÇÃO DO HTML (DOM):
    // Aqui o JavaScript procura no HTML, o elemento que tem o id "radio"
    // + o numero da contador.
    // O 'checked = true' marca aqueles inputs de radio automaticamente
    // Quando o radio é marcado, o CSS que configuramos irá mudar a imagem
    // automaticamente!
    document.getElementById('radio' + contador) = true;

}