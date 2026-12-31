// exemplo de alerta: alert("JOGUE GTA6 AGORA!!!") //


/*

1) Lógica de Programação = saber a sequencia que o computador/projeto quer que você execute as coisas ( fazendo projetos aprendemos cada vez mais)
2) Algoritmo= receita de bolo, passo a passo, sequência lógica

ALGORITMO 1
1- saber quem é quem (imagem, botão, etc)
2- saber que o botão foi clicado e qual foi clicado
3- trocar a foto e o nome do personagem

ALGORITMO 2
1- Pegar a imagem do usuario
2- Enviar para a IA imagem + o que eu quero que ela faça
3- Receber a imagem da IA
4- Colocar a imagem no site

3) Variaveis
- É um pedacinho da memória do computador que você pode guardar alguma coisa
- Exemplo: 
let nome = "Lucia"
let idade = 15
let altura = 1.60
let peso = 50

4) Funções
é um pedacinho de código que SÓ EXECUTA quando você chama ELA

HTML = document
querySeletor= selecionar ALGO no HTML
() = entre parenteses você coloca o que você quer selecionar
 Quem ? Classe = .nomeDaClasse
 Console.log() = mostrar no console do navegador no inspecionar do browser
 innerHTML = colocar algo dentro do HTML

 1)criar uma variável para guadar o que eu quero
 2)ir no HTML ( com o document )
 3) Selecionar quem eu quero com o querySelector
 4) Colocar entre parenteses quem eu quero selecionar (classe)

*/

let nome = document.querySelector (".nome")
let personagem = document.querySelector (".personagem")


// () = Capsula teletransportadora

function escolherPersonagem(nomePersonagem, imagemPersonagem, corPersonagem){

   
    nome.innerHTML = nomePersonagem
    personagem.src = imagemPersonagem
    nome.style.color = corPersonagem
    // innerHTML = colocar algo dentro do HTML
    // src = colocar algo dentro do src da imagem
}

function lerFoto(foto){
// ALERTA - essa parte é chatinha, revisar. Tem coisas que não precisamos entender agora...
// onchange() = quando mudar algo, faça algo
// onclick() = quando clicar em algo, faça algo
// onload() = quando carregar algo, faça algo
// toda vez que eu tenho que ir no SERVIDOR - ASYNC / AWAIT

    let leitor = new FileReader() // fileReader = leitor de arquivos
    leitor.readAsDataURL (foto.files[0]) // readAsDataURL = fiz a leitura da foto e transformei ela em texto
    leitor.onload = async function(){

       let desenho = await puter.ai.txt2img("Transforme a pessoa desta foto em um personagem de videogame: contorno preto grosso, cores vivas, meio corpo, mantendo o rosto parecido. Fundo totalmente transparente: sem cenário, sem chão e sem sombra.",
            {
                model: "replicate:openai/gpt-image-2.5-flare",
                provider: "openai",
                input_image: leitor.result,
                quality: "medium",
                providerOptions: {background: "transparent"}
            })

escolherPersonagem('Você', desenho,'#03ff42')

    }
    //faça algo com a imagem lida
}



