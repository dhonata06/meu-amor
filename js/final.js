/* final.js · mensagem secreta (Etapa 7) e promessa final (Etapa 8). Textos em CONFIG.textos.segredo / final. */
(function () {
  "use strict";
  const Amor = window.Amor, $ = Amor.$;
  const CORACAO = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3 4.8 6.4 4.8c2 0 3.6 1.1 4.6 2.7h2c1-1.6 2.6-2.7 4.6-2.7 3.4 0 5.5 3.5 4 6.9C19.5 16.4 12 21 12 21z"/></svg>';

  Amor.segredo = function () {
    const tx = window.CONFIG.textos, s = tx.segredo, f = tx.final;
    const sec = $("#segredo"), botao = $("#coracao"), msg = $("#segMsg"), final = $("#final");
    $("#segTitulo").textContent = s.titulo; $("#segSub").textContent = s.subtitulo;
    $("#segDica").textContent = s.dica; $("#coracaoRotulo").textContent = s.rotulo;
    $("#segTexto").textContent = s.mensagem; $("#verPromessa").textContent = s.botao;
    $("#finFrase").textContent = f.frase; $("#finTitulo").textContent = f.titulo;
    const comportamento = () => (Amor.reduzMovimento() ? "auto" : "smooth");

    function explodir() {
      if (Amor.reduzMovimento()) return;
      const caixa = $("#burst"); caixa.replaceChildren();
      for (let i = 0; i < 14; i++) {
        const a = (Math.PI * 2 * i) / 14 + Math.random() * .4, d = 70 + Math.random() * 70, e = document.createElement("i");
        e.innerHTML = CORACAO;
        e.style.cssText = `--x:${Math.cos(a) * d}px;--y:${Math.sin(a) * d - 20}px;--s:${.7 + Math.random() * .9};--r:${(Math.random() - .5) * 60}deg;animation-delay:${Math.random() * .15}s`;
        caixa.append(e);
      }
      setTimeout(() => caixa.replaceChildren(), 2000);
    }

    botao.addEventListener("click", () => {
      if (sec.classList.contains("aberto")) return;
      sec.classList.add("aberto"); botao.setAttribute("aria-expanded", "true");
      msg.hidden = false; explodir();
      setTimeout(() => msg.scrollIntoView({ behavior: comportamento(), block: "center" }), 250);
    });
    $("#verPromessa").addEventListener("click", () => {
      final.hidden = false;
      final.scrollIntoView({ behavior: comportamento(), block: "start" });
    });
  };
})();
