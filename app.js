"use strict";

// p = pergunta, o = opções, c = índice da certa (0 = A), e = explicação
const perguntas = [
  { p: "Qual é a unidade da tensão eléctrica?",
    o: ["Ampere", "Volt", "Ohm", "Watt"], c: 1,
    e: "A tensão, ou diferença de potencial, mede-se em volts (V)." },
  { p: "Que grandeza se mede em amperes?",
    o: ["Resistência", "Potência", "Intensidade da corrente", "Energia"], c: 2,
    e: "O ampere (A) é a unidade da corrente: a carga que passa por segundo." },
  { p: "Num exercício, uma resistência de 4 Ω tem 12 V aos seus terminais. Qual é a corrente?",
    o: ["3 A", "8 A", "16 A", "48 A"], c: 0,
    e: "Pela lei de Ohm, I = V / R = 12 / 4 = 3 A." },
  { p: "Um dispositivo em corrente contínua usa 5 V e 2 A. Qual é a potência?",
    o: ["2,5 W", "3 W", "7 W", "10 W"], c: 3,
    e: "Em corrente contínua, P = V × I = 5 × 2 = 10 W." },
  { p: "Qual é a resistência equivalente de 10 Ω e 20 Ω em série?",
    o: ["10 Ω", "30 Ω", "200 Ω", "6,7 Ω"], c: 1,
    e: "Em série, as resistências somam-se: 10 + 20 = 30 Ω." },
  { p: "Duas resistências de 10 Ω em paralelo equivalem a:",
    o: ["20 Ω", "10 Ω", "5 Ω", "100 Ω"], c: 2,
    e: "Para duas resistências iguais em paralelo, o total é metade de uma: 5 Ω." },
  { p: "Qual destes materiais é normalmente usado como isolante?",
    o: ["Cobre", "Alumínio", "Prata", "Borracha"], c: 3,
    e: "A borracha isolante dificulta muito a passagem de corrente. Os outros três são bons condutores." },
  { p: "Num circuito simples em série, a corrente é:",
    o: ["Igual em todos os componentes", "Gasta pelo primeiro componente", "Sempre maior no fim", "Sempre nula"], c: 0,
    e: "Há um único caminho, por isso a corrente é a mesma em todos os componentes." },
  { p: "Num circuito ideal de pilha, lâmpada e interruptor em série, o que acontece com o interruptor aberto?",
    o: ["A lâmpada brilha mais", "A corrente duplica", "Não circula corrente", "A pilha recarrega"], c: 2,
    e: "O interruptor aberto interrompe o único caminho da corrente." },
  { p: "Um aparelho de 100 W funciona durante 10 horas. Que energia consome?",
    o: ["10 kWh", "1 kWh", "110 Wh", "10 Wh"], c: 1,
    e: "E = P × t = 100 W × 10 h = 1000 Wh = 1 kWh." }
];

const el = id => document.getElementById(id);
let atual = 0;
let pontos = 0;

function mostrar() {
  const q = perguntas[atual];
  el("progresso").textContent = `Pergunta ${atual + 1} de ${perguntas.length}`;
  el("pontos").textContent = `Pontuação: ${pontos}`;
  el("barra").value = atual;
  el("pergunta").textContent = q.p;
  el("explicacao").textContent = "";
  el("seguinte").hidden = true;
  el("opcoes").replaceChildren(...q.o.map((texto, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = `${"ABCD"[i]}. ${texto}`;
    b.addEventListener("click", () => responder(i));
    return b;
  }));
}

function responder(escolha) {
  const q = perguntas[atual];
  const botoes = [...el("opcoes").children];
  if (botoes[0].disabled) return;
  botoes.forEach(b => (b.disabled = true));
  botoes[q.c].classList.add("certa");
  botoes[q.c].textContent += " ✓ correcta";
  const acertou = escolha === q.c;
  if (acertou) pontos++;
  else {
    botoes[escolha].classList.add("errada");
    botoes[escolha].textContent += " ✗ a sua escolha";
  }
  el("pontos").textContent = `Pontuação: ${pontos}`;
  el("barra").value = atual + 1;
  el("explicacao").textContent = `${acertou ? "Certo!" : "Ainda não."} ${q.e}`;
  el("seguinte").textContent = atual === perguntas.length - 1 ? "Ver resultado" : "Próxima pergunta";
  el("seguinte").hidden = false;
  el("seguinte").focus();
}

el("seguinte").addEventListener("click", () => {
  atual++;
  if (atual < perguntas.length) {
    mostrar();
    el("pergunta").focus();
    return;
  }
  el("quiz").hidden = true;
  el("final").hidden = false;
  const nota = pontos >= 8 ? "Excelente!" : pontos >= 5 ? "Bom trabalho!" : "Reveja as explicações e tente outra vez.";
  el("resultado").textContent = `Acertou ${pontos} de ${perguntas.length}. ${nota}`;
  el("titulo-final").focus();
});

el("recomecar").addEventListener("click", () => {
  atual = 0;
  pontos = 0;
  el("final").hidden = true;
  el("quiz").hidden = false;
  mostrar();
  el("pergunta").focus();
});

mostrar();

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js")
    .catch(erro => console.warn("Service worker não registado:", erro));
}