/* stars.js · fundo animado: estrelas sutis, poucas partículas douradas e alguns corações subindo devagar. */
(function () {
  "use strict";
  const Amor = window.Amor;

  // Cores (rgb) da paleta: champagne, rosa suave, dourado, rosa antigo
  const COR_ESTRELA = ["255,248,240", "255,248,240", "244,231,233", "226,201,143"];
  const COR_CORACAO = ["197,139,155", "198,166,107", "227,183,194"];
  const MAX_CORACOES = 9;

  /** Desenha um coração de largura ~2*s centrado em (x, y). */
  function coracao(g, x, y, s) {
    g.beginPath();
    g.moveTo(x, y + s * .9);
    g.bezierCurveTo(x - s * 1.5, y - s * .2, x - s * .7, y - s * 1.1, x, y - s * .35);
    g.bezierCurveTo(x + s * .7, y - s * 1.1, x + s * 1.5, y - s * .2, x, y + s * .9);
    g.closePath(); g.fill();
  }

  Amor.estrelas = function () {
    const c = Amor.$("#stars"), g = c.getContext("2d");
    let W, H, R = 1, estrelas = [], coracoes = [];
    const reduz = Amor.reduzMovimento();
    const sorteia = lista => lista[Math.floor(Math.random() * lista.length)];

    function novoCoracao(noFundo) {
      return {
        x: Math.random() * W, y: noFundo ? H + 20 * R : Math.random() * H,
        s: (3 + Math.random() * 3.2) * R,              // tamanho
        v: (5 + Math.random() * 9) * R,                // pixels por segundo
        a: .1 + Math.random() * .16,                   // opacidade bem baixa
        f: Math.random() * 6.28, o: 10 + Math.random() * 14,  // balanço lateral
        cor: sorteia(COR_CORACAO)
      };
    }
    function medir() {
      R = devicePixelRatio || 1; W = c.width = innerWidth * R; H = c.height = innerHeight * R;
      estrelas = Array.from({ length: Math.round(innerWidth * innerHeight / 8000) }, () => ({
        x: Math.random() * W, y: Math.random() * H, r: (Math.random() * 1 + .3) * R,
        p: Math.random() * 6.28, s: Math.random() * .02 + .005, cor: sorteia(COR_ESTRELA)
      }));
      const n = reduz ? 0 : Math.min(MAX_CORACOES, Math.max(4, Math.round(innerWidth / 50)));
      coracoes = Array.from({ length: n }, () => novoCoracao(false));
      c.dataset.coracoes = String(n);
    }
    let antes = 0;
    function desenhar(t) {
      const dt = Math.min(.1, (t - antes) / 1000 || 0); antes = t;
      g.clearRect(0, 0, W, H);
      for (const s of estrelas) {
        const a = .18 + .5 * (.5 + .5 * Math.sin(s.p + t * s.s * .06));
        g.beginPath(); g.arc(s.x, s.y, s.r, 0, 6.28);
        g.fillStyle = `rgba(${s.cor},${a})`; g.fill();
      }
      for (let i = 0; i < coracoes.length; i++) {
        const h = coracoes[i];
        h.y -= h.v * dt;
        if (h.y < -20 * R) { coracoes[i] = novoCoracao(true); continue; }
        const x = h.x + Math.sin(h.f + t / 2400) * h.o * R;
        // some suavemente perto do topo e do pé da tela
        const borda = Math.min(1, Math.max(0, Math.min(h.y, H - h.y) / (H * .18)));
        g.fillStyle = `rgba(${h.cor},${h.a * borda})`;
        coracao(g, x, h.y, h.s);
      }
      if (!reduz) requestAnimationFrame(desenhar);
    }
    medir();
    // com movimento reduzido não há animação contínua: redesenha uma vez ao girar/redimensionar a tela
    addEventListener("resize", () => { medir(); if (reduz) desenhar(0); });
    requestAnimationFrame(desenhar);
  };
})();
