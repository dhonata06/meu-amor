/* historia.js · linha do tempo "Nossa História". Os marcos ficam em CONFIG.historia. */
(function () {
  "use strict";
  const Amor = window.Amor, $ = Amor.$;

  Amor.historia = function () {
    const cfg = window.CONFIG, t = cfg.textos.historia;
    $("#hisTitulo").textContent = t.titulo;
    $("#hisSub").textContent = t.subtitulo;

    const dias = Amor.diasDesde(cfg.dataNamoro).toLocaleString("pt-BR");
    const sub = s => String(s || "").replace(/\{dias\}/g, dias).replace(/\{ela\}/g, cfg.ela).replace(/\{ele\}/g, cfg.ele);
    const lista = $("#timeline");

    (cfg.historia || []).forEach((ev, i) => {
      const li = document.createElement("li"); li.className = "tl-item reveal"; li.style.setProperty("--d", "0s");
      const ponto = document.createElement("span"); ponto.className = "tl-dot"; ponto.setAttribute("aria-hidden", "true");
      ponto.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3 4.8 6.4 4.8c2 0 3.6 1.1 4.6 2.7h2c1-1.6 2.6-2.7 4.6-2.7 3.4 0 5.5 3.5 4 6.9C19.5 16.4 12 21 12 21z"/></svg>';
      const cartao = document.createElement("article"); cartao.className = "tl-card";

      // Data (formatada) quando houver; senão, o rótulo escrito por você. Nada é inventado.
      if (ev.data) {
        const tm = document.createElement("time"); tm.className = "tl-data"; tm.dateTime = ev.data; tm.textContent = Amor.dataLonga(ev.data); cartao.append(tm);
      } else if (ev.rotulo) {
        const sp = document.createElement("span"); sp.className = "tl-data"; sp.textContent = sub(ev.rotulo); cartao.append(sp);
      }
      const h = document.createElement("h3"); h.textContent = sub(ev.titulo); cartao.append(h);
      if (ev.texto) { const p = document.createElement("p"); p.textContent = sub(ev.texto); cartao.append(p); }
      if (ev.foto) {
        const im = document.createElement("img"); im.src = ev.foto; im.alt = ev.alt || ""; im.loading = "lazy"; cartao.append(im);
      }
      li.append(ponto, cartao); lista.append(li);
    });
  };
})();
