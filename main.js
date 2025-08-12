'use strict'

function criarImagem(imagem) {
    const galeria = document.getElementById('galeria')
    const img = document.createElement('img')
    img.src = imagem.url

    galeria.appendChild(img)

}

function carregarImagens() {
    const imagens = [
        // "./img/amar.jpeg",
        // "./img/ana.jpg",
        // "./img/baba.jpeg",
        // "./img/carrossel.jpeg",
        // "./img/coracao.jpg",
        // "./img/dona.jpeg",
        // "./img/franky.jpg",
        // "./img/rebelde.jpg",
        // "./img/teresa.jpg",
        // "./img/vida.jpg"
        //Json
        {
            nome: 'a que nao podia amar',
            url: './img/amar.jpeg'
        },
        {
            nome: 'Trez vezes Ana',
            url: './img/ana.jpg'
        },
        {
            nome: 'Meu coracao e seu',
            url: './img/baba.jpeg'
        },
        {
            nome: 'Carrossel',
            url: './img/carrossel.jpeg'
        },
        {
            nome: 'Coracao indomavel',
            url: './img/coracao.jpg'
        },
        {
            nome: 'A dona',
            url: './img/dona.jpeg'
        },
        {
            nome: 'Eu sou Franky',
            url: './img/franky.jpg'
        },
        {
            nome: 'Rebeldes',
            url: './img/rebelde.jpg'
        },
        {
            nome: 'Teresa',
            url: './img/teresa.jpg'
        },
        {
            nome: 'O que a vida me roubou',
            url: './img/vida.jpg'
        }
    ]



    //     let contador = 0
    //     const limite = imagens.length
    //     while (contador < limite) {
    //         console.log(imagens[contador])
    //         contador++
    //     }
    imagens.forEach(criarImagem)

}
carregarImagens()