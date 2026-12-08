/* main.js · ponto de entrada: liga cada parte da página, na ordem. */
(function () {
  "use strict";
  const Amor = window.Amor, $ = Amor.$;

  Amor.estrelas();
  Amor.boasVindas();
  Amor.hero();
  Amor.intro();
  Amor.musica();
  Amor.carta();
  Amor.galeria();
  Amor.historia();
  Amor.segredo();

  // Rodapé
  const rodape = $("#footer");
  rodape.innerHTML = "<b>♥</b> "; rodape.append(window.CONFIG.rodape);

  // Revelar blocos ao rolar a página. Só começa depois de "Começar nossa história",
  // para o topo da página entrar com a sua animação quando a tela inicial se dissolve.
  function revelarAoRolar() {
    const obs = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("in"); obs.unobserve(e.target); }
    }), { threshold: .08 });
    document.querySelectorAll(".reveal").forEach(el => obs.observe(el));
  }
  if (Amor.entrou) revelarAoRolar(); else window.addEventListener("amor:entrou", revelarAoRolar, { once: true });
})();
