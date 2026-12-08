/* gallery.js · álbum "Pequenos momentos, grandes lembranças": carrossel, legendas, miniaturas, som,
   reproduzir/pausar, tela cheia (lightbox) e carregamento sob demanda dos vídeos. */
(function () {
  "use strict";
  const Amor = window.Amor, $ = Amor.$;

  Amor.galeria = function () {
    const cfg = window.CONFIG, itens = cfg.galeria, t = cfg.textos.galeria, n = itens.length;
    const trilho = $("#track"), miniaturas = $("#thumbs"), botaoSom = $("#sound"), botaoPP = $("#pp"), botaoAmpliar = $("#ampliar");
    const legenda = $("#legenda"), visor = $(".viewer", $("#gallery"));
    const lb = $("#lightbox"), palco = $("#lbStage"), lbLegenda = $("#lbLegenda"), lbContagem = $("#lbCount");
    const conteudo = $("#conteudo"), raiz = document.documentElement;
    let atual = 0, somLigado = false, espera, visivel = false, pausadoManual = false, lbAberto = false, lbIndice = 0, retorno = null;
    const comportamento = () => (Amor.reduzMovimento() ? "auto" : "smooth");

    $("#galTitulo").textContent = t.titulo;
    $("#galSub").textContent = t.subtitulo;

    // ---------- Montagem ----------
    itens.forEach((it, i) => {
      const slide = document.createElement("div"); slide.className = "slide";
      let midia;
      if (it.tipo === "video") {
        // o arquivo só é carregado quando o vídeo está perto de aparecer (data-src -> src)
        midia = document.createElement("video");
        midia.dataset.src = it.src; midia.poster = it.capa; midia.muted = true; midia.loop = true; midia.playsInline = true; midia.preload = "none";
        midia.setAttribute("aria-label", it.alt || t.altVideo);
        midia.addEventListener("play", () => sincronizarBotao(i));
        midia.addEventListener("pause", () => sincronizarBotao(i));
      } else {
        midia = document.createElement("img"); midia.src = it.src; midia.alt = it.alt || t.altFoto; midia.loading = "lazy";
      }
      slide.append(midia);
      slide.addEventListener("click", () => { if (it.tipo === "video") alternar(); else abrirLb(i); });
      trilho.append(slide);

      const mini = document.createElement("button"); mini.type = "button"; mini.className = "thumb"; mini.setAttribute("aria-label", "Ir para o item " + (i + 1));
      const mi = document.createElement("img"); mi.src = it.capa; mi.alt = ""; mi.loading = "lazy"; mini.append(mi);
      mini.addEventListener("click", () => ir(i)); miniaturas.append(mini);
    });

    // ---------- Vídeos ----------
    const videoAtual = () => trilho.children[atual]?.querySelector("video") || null;
    function carregar(i) {
      const v = trilho.children[i]?.querySelector("video");
      if (v && !v.getAttribute("src") && v.dataset.src) { v.src = v.dataset.src; v.preload = "metadata"; }
    }
    const pausarTodos = () => trilho.querySelectorAll("video").forEach(v => v.pause());
    const podeAutoplay = () => Amor.entrou && visivel && !lbAberto && !Amor.reduzMovimento() && !pausadoManual && !document.hidden;

    function tocarAtual() {
      const v = videoAtual(); if (!v) return;
      carregar(atual); v.muted = !somLigado;
      v.play().catch(() => { v.muted = true; v.play().catch(() => {}); });
    }
    /** Decide o que toca: só o vídeo atual, só com a galeria à vista e sem movimento reduzido. */
    function sincronizar() {
      trilho.querySelectorAll("video").forEach(v => { if (v !== videoAtual()) v.pause(); });
      if (!visivel || lbAberto || document.hidden) pausarTodos();
      else if (itens[atual].tipo === "video" && podeAutoplay()) tocarAtual();
    }
    function alternar() {
      const v = videoAtual(); if (!v) return;
      if (v.paused) { pausadoManual = false; tocarAtual(); } else { pausadoManual = true; v.pause(); }
    }
    function sincronizarBotao(i) {
      if (i !== atual) return;
      const v = videoAtual(), tocando = !!v && !v.paused;
      botaoPP.classList.toggle("tocando", tocando);
      botaoPP.setAttribute("aria-label", tocando ? "Pausar vídeo" : "Reproduzir vídeo");
    }

    // ---------- Navegação ----------
    function atualizar(i) {
      atual = i; pausadoManual = false;
      const it = itens[i];
      $("#counter").textContent = `${i + 1} / ${n}`;
      [...miniaturas.children].forEach((b, k) => { b.classList.toggle("active", k === i); if (k === i) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); });
      const mini = miniaturas.children[i];
      if (mini) miniaturas.scrollTo({ left: mini.offsetLeft - miniaturas.clientWidth / 2 + mini.offsetWidth / 2, behavior: comportamento() });
      [...trilho.children].forEach((s, k) => s.classList.toggle("ativo", k === i));
      [i - 1, i, i + 1].forEach(carregar);
      legenda.textContent = it.legenda || ""; legenda.hidden = !it.legenda;
      const video = it.tipo === "video";
      botaoSom.hidden = !video; botaoPP.hidden = !video;
      sincronizarBotao(i); sincronizar();
    }
    function ir(i) {
      i = (i + n) % n;
      trilho.scrollTo({ left: i * trilho.clientWidth, behavior: comportamento() });
    }
    function irSemAnimar(i) { trilho.scrollTo({ left: i * trilho.clientWidth, behavior: "instant" }); atualizar(i); }

    $("#prev").addEventListener("click", () => ir(atual - 1));
    $("#next").addEventListener("click", () => ir(atual + 1));
    trilho.addEventListener("keydown", e => {
      if (e.key === "ArrowLeft") { e.preventDefault(); ir(atual - 1); }
      if (e.key === "ArrowRight") { e.preventDefault(); ir(atual + 1); }
    });
    trilho.addEventListener("scroll", () => {
      clearTimeout(espera);
      espera = setTimeout(() => { const i = Math.round(trilho.scrollLeft / trilho.clientWidth); if (i !== atual) atualizar(i); }, 60);
    }, { passive: true });

    botaoSom.addEventListener("click", () => {
      somLigado = !somLigado; botaoSom.classList.toggle("live", somLigado);
      botaoSom.setAttribute("aria-label", somLigado ? "Desligar o som" : "Ligar o som");
      const v = videoAtual(); if (v) v.muted = !somLigado;
    });
    botaoPP.addEventListener("click", alternar);
    botaoAmpliar.addEventListener("click", () => abrirLb(atual));

    // Só toca com a galeria à vista; fora dela, tudo pausa.
    new IntersectionObserver(es => {
      const v = es[0].intersectionRatio >= 0.3;
      if (v !== visivel) { visivel = v; sincronizar(); }
    }, { threshold: [0, 0.3, 0.6] }).observe(visor);
    document.addEventListener("visibilitychange", sincronizar);
    if (!Amor.entrou) window.addEventListener("amor:entrou", sincronizar, { once: true });

    // ---------- Tela cheia ----------
    function montarLb(i) {
      lbIndice = i; const it = itens[i]; let m;
      if (it.tipo === "video") {
        m = document.createElement("video"); m.src = it.src; m.poster = it.capa; m.controls = true; m.loop = true; m.playsInline = true;
        m.muted = !somLigado; m.setAttribute("aria-label", it.alt || t.altVideo);
        if (!Amor.reduzMovimento()) m.play().catch(() => { m.muted = true; m.play().catch(() => {}); });
      } else {
        m = document.createElement("img"); m.src = it.src; m.alt = it.alt || t.altFoto;
      }
      palco.replaceChildren(m);
      lbContagem.textContent = `${i + 1} / ${n}`;
      lbLegenda.textContent = it.legenda || ""; lbLegenda.hidden = !it.legenda;
    }
    function abrirLb(i) {
      retorno = document.activeElement && document.activeElement !== document.body ? document.activeElement : botaoAmpliar;
      pausarTodos(); lbAberto = true;
      lb.hidden = false; raiz.classList.add("lb-on"); conteudo.inert = true;
      montarLb(i); $("#lbFechar").focus();
    }
    function fecharLb() {
      if (!lbAberto) return;
      lbAberto = false; palco.replaceChildren(); lb.hidden = true; raiz.classList.remove("lb-on"); conteudo.inert = false;
      if (lbIndice !== atual) irSemAnimar(lbIndice); else sincronizar();
      (retorno && retorno.isConnected ? retorno : botaoAmpliar).focus({ preventScroll: true });
    }
    const lbIr = d => montarLb((lbIndice + d + n) % n);

    $("#lbFechar").addEventListener("click", fecharLb);
    $("#lbPrev").addEventListener("click", () => lbIr(-1));
    $("#lbNext").addEventListener("click", () => lbIr(1));
    lb.addEventListener("click", e => { if (e.target === lb || e.target === palco) fecharLb(); });
    document.addEventListener("keydown", e => {
      if (!lbAberto) return;
      if (e.key === "Escape") { e.preventDefault(); fecharLb(); }
      else if (e.key === "ArrowLeft") lbIr(-1);
      else if (e.key === "ArrowRight") lbIr(1);
      else if (e.key === "Tab") {            // mantém o foco dentro da tela cheia
        const foco = [...lb.querySelectorAll("button, video[controls]")].filter(el => !el.hidden);
        const primeiro = foco[0], ultimo = foco[foco.length - 1];
        if (e.shiftKey && document.activeElement === primeiro) { e.preventDefault(); ultimo.focus(); }
        else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primeiro.focus(); }
        else if (!lb.contains(document.activeElement)) { e.preventDefault(); primeiro.focus(); }
      }
    });
    let x0 = null;                           // arrastar para o lado troca de mídia
    palco.addEventListener("pointerdown", e => { x0 = e.clientX; });
    palco.addEventListener("pointerup", e => {
      if (x0 === null) return;
      const dx = e.clientX - x0; x0 = null;
      if (Math.abs(dx) > 50) lbIr(dx < 0 ? 1 : -1);
    });
    palco.addEventListener("pointercancel", () => { x0 = null; });

    atualizar(0);
  };
})();
