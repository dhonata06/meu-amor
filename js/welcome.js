/* welcome.js · tela de boas-vindas (Etapa 1) e textos da introdução (Etapa 2). */
(function () {
  "use strict";
  const Amor = window.Amor, $ = Amor.$;

  /** Tela inicial. A página só aparece depois do toque em "Começar nossa história". */
  Amor.boasVindas = function () {
    const cfg = window.CONFIG, t = cfg.textos.boasVindas;
    const tela = $("#welcome"), conteudo = $("#conteudo"), botao = $("#comecar");
    $("#wProjeto").textContent = cfg.projeto;
    $("#wNome").textContent = cfg.ela || cfg.casal;
    $("#wFrase").textContent = t.frase;
    botao.textContent = t.botao;

    conteudo.inert = true;                       // nada do site recebe foco ou leitura de tela por trás da tela inicial (o botão é o único alcançável pelo teclado)

    botao.addEventListener("click", () => {
      if (Amor.entrou) return;
      Amor.entrou = true;                        // a partir daqui a música pode ser tocada (há um toque da pessoa)
      const raiz = document.documentElement;
      raiz.classList.remove("bv"); raiz.classList.add("entrou");
      conteudo.inert = false;
      window.scrollTo({ top: 0, behavior: "instant" });
      tela.classList.add("saindo"); tela.setAttribute("aria-hidden", "true");
      window.dispatchEvent(new CustomEvent("amor:entrou"));
      setTimeout(() => { tela.hidden = true; conteudo.focus({ preventScroll: true }); }, Amor.reduzMovimento() ? 0 : 1400);
    });
  };

  /** Textos da introdução narrativa. */
  Amor.intro = function () {
    const t = window.CONFIG.textos.intro;
    $("#introTexto").textContent = t.texto;
    $("#introDestaque").textContent = t.destaque;
  };
})();
