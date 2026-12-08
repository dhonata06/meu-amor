# Foi Sem Querer, Mas Era Você

Página romântica interativa. Não usa frameworks nem precisa instalar nada.

## Estrutura

```
index.html            só a marcação (o que aparece na tela)
css/
  base.css            cores, tipografia, revelar ao rolar, divisores, cards, rodapé
  welcome.css         tela de boas-vindas e introdução
  sections.css        topo/contador, música e player de MP3
  letter.css          envelope, lacre e carta em papel
  gallery.css         álbum: carrossel, legendas, tela cheia e miniaturas
  historia.css        linha do tempo
  final.css           mensagem secreta e promessa final
config/
  config.js           TUDO que se edita: datas, nomes, música, mídias
  carta.js            só o texto da carta
js/
  util.js             funções comuns (datas, movimento reduzido)
  stars.js            céu estrelado
  welcome.js          tela de boas-vindas e introdução
  hero.js             topo e contador (anos, meses, dias, horas, minutos)
  music.js            música (Spotify, Spotify embutido, MP3 com volume)
  letter.js           envelope, lacre, abertura em etapas e escrita da carta
  gallery.js          álbum, vídeos sob demanda e tela cheia
  historia.js         linha do tempo
  final.js            mensagem secreta e promessa final
  main.js             liga tudo, na ordem
media/                vídeos, capas e foto usados pela página
```

Os scripts são comuns (sem módulos) de propósito: a página abre com duplo clique
em `index.html`, sem servidor.

## Como editar

- **Datas, nomes, música, fotos e vídeos:** `config/config.js`.
- **Legendas das fotos/vídeos:** campo `legenda` de cada item de `galeria` (vazio = nada aparece). `alt` descreve a mídia para leitores de tela.
- **Mensagem secreta e tela final:** `textos.segredo` (título, dica, `mensagem`, botão) e `textos.final` (frase central e "TE AMO MIL MILHÕES!") em `config/config.js`.
- **Linha do tempo:** lista `historia` em `config/config.js`. Cada marco tem `data` (AAAA-MM-DD, opcional) ou `rotulo`, `titulo`, `texto` e `foto` (opcional). Copie um bloco para criar outro. `{dias}` vira o total de dias.
- **Texto da carta:** `config/carta.js` (um parágrafo por linha; `**texto**` destaca). A assinatura final e o
  cabeçalho "Para ..." ficam em `config/config.js`.
- **Textos das telas** (boas-vindas, introdução, instruções e botões da carta): `textos` em `config/config.js`.
  `{ela}` e `{ele}` viram os nomes. `escreverCarta: false` mostra a carta inteira, sem a digitação.
- **Cores e fontes:** variáveis no topo de `css/base.css`. A paleta do projeto é `--rosa-suave`, `--vinho`,
  `--champagne`, `--rosa-antigo` e `--dourado`; os tons escuros e os realces derivam dela.
- **Fontes:** Cormorant Garamond (títulos), Lora (textos longos) e Inter (detalhes e controles), todas do Google Fonts.

### Música (3 modos, em `config/config.js`)

1. Padrão: o botão abre o Spotify.
2. `embed: true` (agora é o padrão): ao tocar em "Ouvir nossa música", o player do Spotify aparece dentro da página e a música já começa.
   Só funciona na página hospedada por você (dentro do Claude o botão abre o Spotify em outra aba, e o mesmo acontece se o
   Spotify não carregar). Quem não estiver logada no Spotify ouve um trecho de 30 s.
3. `audio: "media/musica.mp3"`: toca um arquivo seu, inteiro, para qualquer pessoa.
   Use só música que você tenha direito de usar.

## Como executar no seu computador

Abra `index.html` no navegador (duplo clique). As fontes do Google precisam de internet.

## Como publicar

A página é estática: não precisa de servidor nem de instalação.

**Antes de enviar (checklist)**
1. Abra `index.html` no seu computador e passe pela história inteira, no celular também.
2. Troque o que quiser em `config/config.js` (legendas, datas, mensagem secreta) e `config/carta.js` (carta).
3. Se tiver o MP3 (e direito de usar), coloque em `media/` e preencha `musica.audio` com `"media/musica.mp3"`.
4. Confira os textos e nomes. Não coloque senhas ou chaves em nenhum arquivo.

**Netlify Drop (o mais simples)**
1. Acesse app.netlify.com/drop.
2. Arraste a pasta do projeto inteira (com `media/`, `css/`, `js/`, `config/`, `index.html`, `_headers`).
3. Copie o link gerado e envie para ela. Você pode renomear o endereço nas configurações do site.

**GitHub Pages:** crie um repositório, envie os arquivos (sem a pasta `tests/`, se preferir) e ative Pages em Settings.
Se o repositório for público, o código e as mídias ficam públicos.

**Privacidade:** a página tem `noindex` e `robots.txt` para os buscadores não listarem. Mesmo assim, quem tiver o link
consegue abrir; envie só para ela.

**Música do Spotify:** o botão abre o Spotify (o link tem um código de rastreio de compartilhamento; se preferir,
use o link sem o trecho depois de `?`). Para tocar na própria página, use `embed: true` (só na página hospedada) ou um MP3.

## Testes

`tests/regressao.js` (precisa de Node e do pacote `playwright`) abre a página em um navegador automático e confere
todas as etapas, acessibilidade, movimento reduzido, rolagem horizontal, peso e preparação para hospedagem:

```
node regressao.js file:///caminho/para/index.html
```

## Registro de alterações

### Sprint 1: auditoria e estrutura
- Código separado em arquivos por responsabilidade.
- Configuração central e texto da carta isolados.
- Idioma da página declarado (`pt-BR`).
- Código morto removido. Visual e comportamento idênticos aos da versão anterior.

### Sprint 2: identidade visual
- Paleta do Prompt Mestre (rosa suave, vinho, champagne, rosa antigo e dourado) sobre fundo de vinho profundo; o neon saiu.
- Tipografia nova: Cormorant Garamond, Lora e Inter. Nenhum texto abaixo de 14 px.
- Cards com borda fina e moldura interna; botões e controles com pelo menos 44 px de toque; barra do player com área de toque de 44 px.
- Luz suave de fundo, estrelas mais discretas e até 9 corações bem sutis subindo devagar (nenhum com movimento reduzido).
- Entrada suave dos blocos, itens do topo em sequência e divisores que se desenham ao aparecer.
- Correção: o player de MP3 vazio aparecia ao lado do botão do Spotify fora do Claude (faltava a regra `[hidden]`).
- Testes: 52 verificações, incluindo contraste, toque, tamanho de texto e larguras de 320 a 1024 px.

### Sprint 3: boas-vindas, introdução e carta
- Tela de boas-vindas com o nome dela; a página só aparece depois de "Começar nossa história" (esse toque libera a música).
- Introdução "O encontro inesperado", com um fio dourado que conduz até a carta.
- Envelope com forro, aba em 3D e lacre com as iniciais (ele & ela). Ao tocar: o lacre quebra, a aba abre, o papel sai, a carta se expande e o texto aparece digitado.
- Carta em papel champagne com textura e moldura dourada; botões "Mostrar a carta toda" e "Continuar".
- Texto da carta conforme o Prompt Mestre (12 parágrafos) e assinatura "Com todo o amor do mundo, seu eterno namorado.".
- Corrigido: a aba aberta cobria o título da carta.
- Ordem da página: contador, introdução, carta, música e galeria.
- Testes: 82 verificações.

### Sprint 4: memórias
- Galeria "Pequenos momentos, grandes lembranças.": legendas editáveis (vazias não aparecem), botão Ampliar com tela cheia (Esc, setas, arrastar, toque fora), reproduzir/pausar e som nos vídeos, transições suaves.
- Vídeos só carregam perto de aparecer e pausam fora da galeria; com movimento reduzido não tocam sozinhos.
- Linha do tempo "Nossa História" configurável: esbarrão no pagode, início do namoro (29/09/2026), hoje e o que vem pela frente. Só a data do namoro é exibida; nenhuma outra foi inventada.
- Contador completo (anos, meses, dias, horas e minutos), atualizado a cada segundo.
- Player de MP3: volume, silenciar e animação enquanto toca. O modo Spotify segue igual.
- Nova ordem: contador, introdução, carta, galeria, linha do tempo, música. "Continuar" leva à galeria.
- Testes: 115 verificações.

### Sprint 5: segredo e promessa
- Coração secreto depois da música: ao tocar, solta corações e revela uma mensagem (por padrão, uma frase da sua carta; troque em `textos.segredo.mensagem`).
- Botão "Ver a minha promessa" abre a tela final: frase central, anel com coração e "TE AMO MIL MILHÕES! ❤️". A tela final só aparece depois do segredo.
- Teclado, leitor de tela e movimento reduzido (sem batimento nem corações voando) tratados.
- Ordem: contador, introdução, carta, galeria, linha do tempo, música, segredo, final.
- Testes: 127 verificações.

### Sprint 6: revisão final e hospedagem
- Auditoria automática: sem IDs duplicados, sem botões ou links sem nome, sem imagens sem `alt`, links externos seguros, sem chaves no código.
- Preparação: descrição, cor do tema, ícone da aba (embutido), `noindex`, aviso sem JavaScript, `_headers` (cache e segurança) e `robots.txt`.
- Peso: projeto com cerca de 1,4 MB; a carga inicial (sem vídeos, que carregam sob demanda) fica em cerca de 340 KB.
- Passo a passo de publicação e checklist neste README.
- Testes: 139 verificações, incluindo rolagem completa em 320, 390, 768 e 1280 px.
