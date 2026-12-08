/* hero.js · topo da página: texto do casal e contador (dias no título; anos, meses, dias, horas e minutos abaixo). */
(function () {
  "use strict";
  const Amor = window.Amor, $ = Amor.$;

  const UNIDADES = [["anos", "ano", "anos"], ["meses", "mês", "meses"], ["dias", "dia", "dias"], ["horas", "hora", "horas"], ["minutos", "minuto", "minutos"]];

  Amor.hero = function () {
    const cfg = window.CONFIG;
    $("#couple").textContent = cfg.casal;
    $("#since").textContent = "juntos desde " + Amor.dataLonga(cfg.dataNamoro);
    const inicio = Amor.parseData(cfg.dataNamoro);

    const celulas = UNIDADES.map(([chave, um, varios]) => {
      const caixa = document.createElement("div"), num = document.createElement("b"), rot = document.createElement("span");
      caixa.append(num, rot); $("#units").append(caixa);
      return { chave, um, varios, num, rot };
    });

    function atualizar() {
      const agora = new Date(), d = Amor.diferenca(inicio, agora);
      const dias = Amor.diasDesde(cfg.dataNamoro, agora).toLocaleString("pt-BR");
      if ($("#days").textContent !== dias) $("#days").textContent = dias;
      celulas.forEach(c => {
        const v = String(d[c.chave]), rot = d[c.chave] === 1 ? c.um : c.varios;
        if (c.num.textContent !== v) c.num.textContent = v;
        if (c.rot.textContent !== rot) c.rot.textContent = rot;
      });
    }
    atualizar();
    setInterval(atualizar, 1000);
  };
})();
