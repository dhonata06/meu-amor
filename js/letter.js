/* letter.js · envelope, lacre, abertura em etapas e escrita da carta (Etapa 3).
   Sequência ao tocar: lacre quebra > aba abre e o papel sai > a carta se expande > o texto aparece. */
(function () {
  "use strict";
  const Amor = window.Amor, $ = Amor.$;
  const CORACAO = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3 4.8 6.4 4.8c2 0 3.6 1.1 4.6 2.7h2c1-1.6 2.6-2.7 4.6-2.7 3.4 0 5.5 3.5 4 6.9C19.5 16.4 12 21 12 21z"/></svg>';

  Amor.carta = function () {
    const cfg = window.CONFIG, t = cfg.textos.carta;
    const sec = $("#letterSec"), env = $("#envelope"), dica = $("#hint"), papel = $("#paper");
    const caixa = $("#letterText"), btnTudo = $("#revealAll"), btnCont = $("#continuar");

    /* ---- textos ---- */
    $("#cartaTitulo").textContent = t.titulo;
    $("#cartaSub").textContent = t.subtitulo;
    dica.textContent = t.dica;
    btnTudo.textContent = t.revelarTudo; btnCont.textContent = t.continuar;
    const troca = s => s.replace("{ela}", cfg.ela || "").replace("{ele}", cfg.ele || "").trim();
    $("#cartaPara").textContent = t.para && (cfg.ela || !t.para.includes("{ela}")) ? troca(t.para) : "";
    // lacre: iniciais de vocês (ele & ela) ou, sem nomes, um coração
    if (cfg.ele && cfg.ela) $("#sealTxt").textContent = cfg.ele[0].toUpperCase() + "&" + cfg.ela[0].toUpperCase();
    else $("#sealTxt").innerHTML = CORACAO;

    /* ---- escrita do texto ---- */
    const dados = cfg.carta.map(r => ({ forte: r.startsWith("**"), texto: r.replace(/\*\*/g, "") }));
    const paragrafos = [], cursor = document.createElement("span");
    cursor.className = "caret"; cursor.setAttribute("aria-hidden", "true");
    const letras = s => window.Intl && Intl.Segmenter
      ? Array.from(new Intl.Segmenter("pt", { granularity: "grapheme" }).segment(s), x => x.segment)
      : Array.from(s);
    const caracteres = dados.map(d => letras(d.texto));
    let completo = false, digitando = false, timer = null, inicio = null, seguir = true;

    function paragrafo(i) {
      while (paragrafos.length <= i) {
        const p = document.createElement("p");
        if (dados[paragrafos.length].forte) p.className = "strong";
        caixa.append(p); paragrafos.push(p);
      }
      return paragrafos[i];
    }
    function concluir() {
      digitando = false; completo = true; cursor.remove();
      $("#letterSign").textContent = cfg.assinatura || "";
      btnTudo.hidden = true; btnCont.hidden = false;
    }
    function mostrarTudo() {
      clearTimeout(timer); clearTimeout(inicio);
      dados.forEach((d, i) => { paragrafo(i).textContent = d.texto; });
      concluir();
    }
    function acompanhar() {
      if (!seguir) return;
      const y = cursor.getBoundingClientRect().bottom, limite = innerHeight - 120;
      if (y > limite) window.scrollBy(0, y - limite);
    }
    function digitar() {
      digitando = true; seguir = true; let pi = 0, ci = 0;
      const passo = () => {
        if (!digitando) return;
        if (pi >= dados.length) { concluir(); return; }
        const p = paragrafo(pi), arr = caracteres[pi];
        if (ci < arr.length) {
          const c = arr[ci++]; p.textContent = arr.slice(0, ci).join(""); p.append(cursor); acompanhar();
          const pausa = /[.!?]/.test(c) ? 200 : /[,:;]/.test(c) ? 80 : 0;
          timer = setTimeout(passo, 9 + Math.random() * 9 + pausa);
        } else { pi++; ci = 0; timer = setTimeout(passo, 450); }
      };
      passo();
    }
    // Se a pessoa rolar a página, paramos de acompanhar o cursor
    ["wheel", "touchmove"].forEach(ev => addEventListener(ev, () => { if (digitando) seguir = false; }, { passive: true }));
    papel.addEventListener("click", () => { if (digitando) mostrarTudo(); });
    btnTudo.addEventListener("click", mostrarTudo);
    btnCont.addEventListener("click", () => $("#gallery").scrollIntoView({ behavior: "smooth", block: "start" }));

    /* ---- sequência de abertura ---- */
    let estado = "fechada", seq = [];                       // fechada | abrindo | aberta
    const depois = (fn, ms) => seq.push(setTimeout(fn, ms));
    const limpar = () => { seq.forEach(clearTimeout); seq = []; };

    function comecarLeitura(instantaneo) {
      if (completo) { btnTudo.hidden = true; btnCont.hidden = false; return; }
      if (!cfg.escreverCarta || instantaneo) { mostrarTudo(); return; }
      btnTudo.hidden = false;
      setTimeout(() => $("#scene").scrollIntoView({ behavior: "smooth", block: "start" }), 250);
      inicio = setTimeout(digitar, 700);
    }
    function abrir() {
      limpar();
      estado = "abrindo";
      env.setAttribute("aria-expanded", "true"); env.setAttribute("aria-label", "Fechar a carta");
      dica.textContent = t.dicaAberta;
      if (Amor.reduzMovimento()) {
        sec.classList.add("broken", "open", "reading"); estado = "aberta"; comecarLeitura(true); return;
      }
      const quebrado = sec.classList.contains("broken");
      if (!quebrado) sec.classList.add("cracking");
      depois(() => { sec.classList.add("open", "broken"); sec.classList.remove("cracking"); }, quebrado ? 30 : 450);
      depois(() => { sec.classList.add("reading"); estado = "aberta"; comecarLeitura(false); }, quebrado ? 1000 : 1350);
    }
    function fechar() {
      limpar(); clearTimeout(inicio);
      if (digitando) mostrarTudo();
      estado = "fechada";
      env.setAttribute("aria-expanded", "false"); env.setAttribute("aria-label", "Abrir a carta");
      dica.textContent = t.dica;
      sec.classList.remove("reading", "cracking");
      if (Amor.reduzMovimento()) sec.classList.remove("open"); else depois(() => sec.classList.remove("open"), 700);
    }
    env.onclick = () => (estado === "fechada" ? abrir() : fechar());
  };
})();
