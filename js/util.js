/* util.js · utilidades compartilhadas. Tudo fica no objeto global "Amor". */
(function () {
  "use strict";
  const Amor = (window.Amor = window.Amor || {});

  /** Vira true quando a pessoa toca em "Começar nossa história" (libera a música). */
  Amor.entrou = false;

  Amor.$ = (seletor, raiz = document) => raiz.querySelector(seletor);

  Amor.MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];

  /** "2026-09-29" -> Date local (sem deslocamento de fuso). */
  Amor.parseData = s => { const [a, m, d] = s.split("-").map(Number); return new Date(a, m - 1, d); };

  /** "2026-09-29" -> "29 de setembro de 2026". */
  Amor.dataLonga = s => { const d = Amor.parseData(s); return `${d.getDate()} de ${Amor.MESES[d.getMonth()]} de ${d.getFullYear()}`; };

  /** Soma meses a uma data sem estourar o fim do mês (31/jan + 1 mês = 28/fev). */
  const somaMeses = (d, n) => {
    const r = new Date(d.getFullYear(), d.getMonth() + n, 1, d.getHours(), d.getMinutes());
    r.setDate(Math.min(d.getDate(), new Date(r.getFullYear(), r.getMonth() + 1, 0).getDate()));
    return r;
  };

  /** Tempo entre duas datas em anos, meses, dias, horas e minutos (meses pelo calendário). */
  Amor.diferenca = (inicio, fim) => {
    if (fim <= inicio) return { anos: 0, meses: 0, dias: 0, horas: 0, minutos: 0 };
    let total = (fim.getFullYear() - inicio.getFullYear()) * 12 + fim.getMonth() - inicio.getMonth();
    if (somaMeses(inicio, total) > fim) total--;
    const resto = Math.floor((fim - somaMeses(inicio, total)) / 6e4);
    return { anos: Math.floor(total / 12), meses: total % 12, dias: Math.floor(resto / 1440), horas: Math.floor(resto % 1440 / 60), minutos: resto % 60 };
  };

  /** Total de dias corridos desde uma data "AAAA-MM-DD" (nunca negativo). */
  Amor.diasDesde = (s, agora = new Date()) =>
    Math.max(0, Math.round((new Date(agora.getFullYear(), agora.getMonth(), agora.getDate()) - Amor.parseData(s)) / 864e5));

  /** Respeita a preferência do sistema por menos movimento. */
  Amor.reduzMovimento = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
})();
