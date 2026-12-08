/* ============================================================
   CONFIGURAÇÃO CENTRAL  ·  Foi Sem Querer, Mas Era Você
   Tudo que você pode querer trocar fica aqui.
   O texto da carta fica em config/carta.js.
   Não coloque senhas ou chaves neste arquivo (a página é pública).
   ============================================================ */
window.CONFIG = {
  projeto: "Foi Sem Querer, Mas Era Você",

  // Pessoas e datas (AAAA-MM-DD). Campos vazios serão usados nas próximas sprints.
  casal: "Nós dois",                 // texto pequeno no topo da página
  ela: "Ana Clara",                   // nome dela
  ele: "Dhonata",                    // o seu nome
  dataNamoro: "2026-09-29",          // início do namoro (alimenta o contador)
  primeiroEncontro: "",              // PREENCHER: dia do pagode em que vocês se esbarraram

  // Música
  musica: {
    titulo: "Nossa Música",
    subtitulo: "A trilha sonora do nosso amor",
    link: "https://open.spotify.com/track/7ncpeYDcVRsp7UA1US3mNu?si=OnaYqqTER6e41gHn7fCzhA&utm_source=copy-link&sci=spotify%3Acard-config%3A2AWWrGhR6fefHzk22Df3ZN",
    // Modo 1 (padrão): o botão abre o Spotify.
    // Modo 2: embed = true mostra o player do Spotify dentro da página e já começa a tocar ao tocar no botão.
    //         Só funciona na página hospedada por você; dentro do Claude o botão abre o Spotify em outra aba.
    embed: true,
    // Modo 3: coloque o caminho de um MP3 seu, ex.: "media/musica.mp3".
    //         Tem prioridade sobre os outros modos e toca na própria página.
    audio: "",
    faixa: "Nossa música"            // nome mostrado no player de MP3
  },

  // Carta
  carta: window.CARTA,               // vem de config/carta.js
  assinatura: "Te amo muito! Do seu eterno namorado. ❤️",   // fecha a carta (deixe "" para não mostrar)
  escreverCarta: true,               // true = o texto aparece "digitado"; false = aparece inteiro de uma vez

  // Textos das telas. {ela} e {ele} viram os nomes acima.
  textos: {
    boasVindas: {
      frase: "Preparei algo diferente para você minha vida...",
      botao: "Começar nossa história ❤️"
    },
    intro: {
      texto: "Em meio a mais de mil pessoas, em um sábado de pagode, dois desconhecidos estavam prestes a viver algo que nenhum dos dois imaginava...",
      destaque: "Às vezes, os melhores encontros acontecem quando menos esperamos."
    },
    carta: {
      titulo: "Uma carta pra você",
      subtitulo: "Escrita pensando em nós. ❤️",
      dica: "Toque na carta para descobrir o que eu tenho a te dizer...",
      dicaAberta: "Toque no envelope para fechar a carta",
      para: "Para {ela}",             // cabeçalho do papel (deixe "" para não mostrar)
      revelarTudo: "Mostrar a carta toda",
      continuar: "Continuar"
    },
    galeria: {
      titulo: "Pequenos momentos, grandes lembranças.",
      subtitulo: "Um pouco da nossa história em imagens. ❤️",
      altFoto: "Foto do casal",         // descrição padrão para leitores de tela (cada item pode ter o seu "alt")
      altVideo: "Vídeo do casal"
    },
    historia: {
      titulo: "Nossa História",
      subtitulo: "Momentos que marcaram nossa jornada"
    },
    segredo: {
      titulo: "Algo que ainda não te contei. ❤️",
      subtitulo: "Existe uma última coisa guardada aqui",
      dica: "Toque no coração para descobrir...",
      rotulo: "Tocar no coração para revelar a mensagem secreta",
      // Frase tirada da sua carta. Troque por outra se quiser.
      mensagem: "Eu te escolheria naquele evento, entre aquelas mil pessoas, escolheria novamente em todas as vidas e continuaria escolhendo você em cada uma delas.",
      botao: "Ver a minha promessa"
    },
    final: {
      frase: "Entre mais de mil pessoas, meu destino esbarrou justamente em você. E, desde então, nunca mais quis seguir outro caminho.",
      titulo: "TE AMO MIL MILHÕES! ❤️"
    }
  },

  // Galeria: tipo "foto" ou "video"; "capa" é a miniatura/pôster.
  // "legenda": texto que aparece embaixo da mídia (vazia = nada aparece). Escreva as suas!
  // "alt": descrição para leitores de tela (opcional).
  galeria: [
    { tipo: "video", src: "media/v1.mp4",   capa: "media/v1.jpg",   legenda: "", alt: "" },
    { tipo: "video", src: "media/v2.mp4",   capa: "media/v2.jpg",   legenda: "", alt: "" },
    { tipo: "video", src: "media/v3.mp4",   capa: "media/v3.jpg",   legenda: "", alt: "" },
    { tipo: "video", src: "media/v4.mp4",   capa: "media/v4.jpg",   legenda: "", alt: "" },
    { tipo: "video", src: "media/v5.mp4",   capa: "media/v5.jpg",   legenda: "", alt: "" },
    { tipo: "foto",  src: "media/foto.jpg", capa: "media/foto.jpg", legenda: "", alt: "" }
  ],

  // Linha do tempo. Cada marco: "data" (AAAA-MM-DD, opcional; se vazia aparece o "rotulo"), "titulo", "texto"
  // e "foto" (caminho de uma imagem, opcional). {dias}, {ela} e {ele} viram valores reais.
  // Só entram datas que você confirmou. Para novos marcos, copie um bloco e preencha.
  historia: [
    { data: "", rotulo: "Um sábado de pagode", titulo: "O esbarrão",
      texto: "Em meio a um evento com mais de mil pessoas, eu esbarrei em você e derrubei seu copo e seu celular no chão. Éramos dois estranhos, sem imaginar que aquele encontro inesperado seria o começo de uma das histórias mais bonitas das nossas vidas.",
      foto: "", alt: "" },
    { data: "2026-09-29", rotulo: "", titulo: "Começamos a namorar",
      texto: "Antes éramos dois desconhecidos. Hoje você é minha pessoa favorita, meu amor e minha companheira.",
      foto: "", alt: "" },
    { data: "", rotulo: "Hoje", titulo: "Escolhendo você",
      texto: "Já são {dias} dias de amor, e todos os dias eu vou escolher te amar.",
      foto: "", alt: "" },
    { data: "", rotulo: "O que vem pela frente", titulo: "Nossos sonhos",
      texto: "Realizar nossos sonhos, superar nossas dificuldades e continuar escolhendo você, até o dia em que eu tiver a felicidade de te chamar de minha esposa.",
      foto: "", alt: "" }
  ],

  rodape: "Um presente para tornar esse momento especial."
};
