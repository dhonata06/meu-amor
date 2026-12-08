
/* music.js · Nossa Música: revelação e Spotify incorporado. */
(function () {
  "use strict";

  const Amor = window.Amor;
  const $ = Amor.$;

  Amor.musica = function () {
    const m = window.CONFIG.musica;

    $("#musicTitle").textContent = m.titulo;
    $("#musicSub").textContent = m.subtitulo;

    const secao = $("#music");
    const stage = $(".music .stage");

    // Revelação da seção
    const obs = new IntersectionObserver(es => {
      if (es[0].isIntersecting) {
        obs.disconnect();

        setTimeout(() => {
          secao.classList.add("revealed");
        }, 2200);
      }
    }, { threshold: 0.5 });

    obs.observe(secao);

    // Prioriza MP3, caso exista.
    if (m.audio) {
      iniciarPlayerMp3(m);
    } else if (m.embed || m.link) {
      iniciarSpotifyEmbutido(m);
    }
  };

  /**
   * Spotify incorporado.
   * A reprodução acontece dentro da própria página.
   * O usuário controla o Play diretamente no Spotify.
   */
  function iniciarSpotifyEmbutido(m) {
    const link = m.link || "";

    const id = (link.match(/track\/([A-Za-z0-9]+)/) || [])[1];

    if (!id) {
      console.error("Não foi possível identificar a música do Spotify.");
      return;
    }

    const alvo = document.createElement("div");
    alvo.className = "spotify-embed";

    alvo.innerHTML = `
      <iframe
        src="https://open.spotify.com/embed/track/${id}?utm_source=generator"
        width="100%"
        height="152"
        frameborder="0"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy"
        title="Nossa Música - Spotify">
      </iframe>
    `;

    const stage = $(".music .stage");

    // Substitui os controles antigos pelo player oficial.
    stage.replaceChildren(alvo);
  }

  /**
   * Player próprio para arquivo MP3.
   */
  function iniciarPlayerMp3(m) {
    const pl = $("#player");
    const au = new Audio(m.audio);

    const fmt = t =>
      isFinite(t)
        ? Math.floor(t / 60) + ":" +
          String(Math.floor(t % 60)).padStart(2, "0")
        : "0:00";

    au.preload = "metadata";

    pl.hidden = false;
    $("#musicLink").hidden = true;
    $("#ptitle").textContent = m.faixa;

    const pintar = () => {
      $("#pfill").style.width =
        (au.duration ? au.currentTime / au.duration * 100 : 0) + "%";

      $("#ptime").textContent =
        fmt(au.currentTime) + " / " + fmt(au.duration);
    };

    $("#pbtn").onclick = () => {
      au.paused
        ? au.play().catch(() => {})
        : au.pause();
    };

    au.onplay = () => {
      pl.classList.add("playing");
      $("#pbtn").setAttribute("aria-label", "Pausar");
    };

    au.onpause = () => {
      pl.classList.remove("playing");
      $("#pbtn").setAttribute("aria-label", "Tocar");
    };

    au.ontimeupdate = pintar;
    au.onloadedmetadata = pintar;

    au.onended = () => {
      au.currentTime = 0;
      pintar();
    };

    Amor.audioMusica = au;

    // Volume
    const faixa = $("#pvolume");
    const mudo = $("#pmute");

    au.volume = 0.5;
    const mudavel = Math.abs(au.volume - 0.5) < 0.01;
    au.volume = 1;

    faixa.hidden = !mudavel;

    const pintarVol = () => {
      faixa.value = au.muted ? 0 : au.volume;

      mudo.setAttribute(
        "aria-pressed",
        String(au.muted || au.volume === 0)
      );

      mudo.setAttribute(
        "aria-label",
        au.muted || au.volume === 0
          ? "Ativar o som"
          : "Silenciar"
      );
    };

    faixa.oninput = () => {
      au.volume = Number(faixa.value);
      au.muted = au.volume === 0;
      pintarVol();
    };

    mudo.onclick = () => {
      if (au.volume === 0) au.volume = 0.6;
      au.muted = !au.muted;
      pintarVol();
    };

    pintarVol();

    // Barra de progresso
    const buscar = x => {
      const r = $("#pbar").getBoundingClientRect();

      if (au.duration) {
        au.currentTime =
          Math.min(1, Math.max(0, (x - r.left) / r.width)) *
          au.duration;
      }
    };

    $("#pbar").onclick = e => buscar(e.clientX);

    $("#pbar").onkeydown = e => {
      if (e.key === "ArrowRight") au.currentTime += 5;
      if (e.key === "ArrowLeft") au.currentTime -= 5;
    };
  }

})();
