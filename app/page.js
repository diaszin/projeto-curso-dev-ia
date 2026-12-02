"use client";
import { useState } from 'react';

const QUESTIONS = [
  {c:"Futebol", q:"Quem ganhou a Copa do Mundo de 2022?", o:["França","Brasil","Croácia","Argentina"], a:3},
  {c:"Pagode", q:"De qual gênero musical nasceu o pagode?", o:["Samba","Forró","Axé","Funk"], a:0},
  {c:"Futebol", q:"Quantos jogadores de LINHA um time tem em campo (sem contar o goleiro)?", o:["11","10","9","12"], a:1, trick:true},
  {c:"Pagode", q:"Qual grupo canta 'Tá Vendo Aquela Lua'?", o:["Raça Negra","Exaltasamba","Revelação","Só Pra Contrariar"], a:1},
  {c:"Futebol", q:"Quantas Copas do Mundo o Brasil já ganhou?", o:["4","5","6","3"], a:1},
  {c:"Pagode", q:"Qual grupo canta 'Deixa Acontecer'?", o:["Revelação","Soweto","Molejo","Art Popular"], a:0},
  {c:"Futebol", q:"No 7x1 da Alemanha na Copa de 2014, quantos gols o Brasil fez?", o:["0","1","2","7"], a:1, trick:true},
  {c:"Pagode", q:"Qual cantor ficou famoso com 'Deixa a Vida Me Levar'?", o:["Zeca Pagodinho","Alexandre Pires","Belo","Thiaguinho"], a:0},
  {c:"Futebol", q:"Quem é o maior artilheiro da história das Copas do Mundo?", o:["Pelé","Ronaldo Fenômeno","Miroslav Klose","Messi"], a:2, trick:true},
  {c:"Pagode", q:"Quantas cordas tem um cavaquinho?", o:["6","4","5","7"], a:1, trick:true},
  {c:"Futebol", q:"Quantas Copas do Mundo o Pelé ganhou como jogador?", o:["3","2","4","5"], a:0},
  {c:"Pagode", q:"Qual cantor foi vocalista do Só Pra Contrariar antes de seguir carreira solo?", o:["Péricles","Alexandre Pires","Luiz Carlos","Belo"], a:1},
  {c:"Futebol", q:"Quem foi o campeão da Libertadores de 2019, em final contra o River Plate?", o:["Palmeiras","Santos","Flamengo","Grêmio"], a:2},
  {c:"Pagode", q:"Qual cantor foi vocalista do Soweto?", o:["Belo","Thiaguinho","Zeca Pagodinho","Netinho"], a:0},
  {c:"Futebol", q:"Em que cidade fica o estádio do Maracanã?", o:["São Paulo","Rio de Janeiro","Belo Horizonte","Salvador"], a:1},
  {c:"Pagode", q:"Qual cantor saiu do Exaltasamba para seguir carreira solo?", o:["Thiaguinho","Dilsinho","Mumuzinho","Ferrugem"], a:0, trick:true},
  {c:"Futebol", q:"Quem é o único país que jogou TODAS as Copas do Mundo?", o:["Alemanha","Argentina","Itália","Brasil"], a:3},
  {c:"Pagode", q:"Qual cantor é a voz do Raça Negra?", o:["Péricles","Luiz Carlos","Belo","Alexandre Pires"], a:1},
  {c:"Futebol", q:"Como o Brasil venceu a final da Copa de 1994 contra a Itália?", o:["Gol de ouro","Nos pênaltis","Placar de 3x0","Placar de 1x0"], a:1},
  {c:"Pagode", q:"Qual grupo nasceu no bloco Cacique de Ramos, no Rio de Janeiro?", o:["Fundo de Quintal","Molejo","Pixote","Os Travessos"], a:0},
  {c:"Futebol", q:"Quantos gols o Ronaldo Fenômeno fez em Copas do Mundo?", o:["12","15","18","10"], a:1},
  {c:"Pagode", q:"Qual cantor é famoso pela música 'Identidade'?", o:["Jorge Aragão","Zeca Pagodinho","Arlindo Cruz","Netinho"], a:0},
  {c:"Futebol", q:"Quantas vezes Lionel Messi ganhou a Bola de Ouro até 2023?", o:["7","8","6","9"], a:1},
  {c:"Pagode", q:"Qual instrumento o Almir Guineto popularizou no pagode?", o:["Violão","Banjo","Sanfona","Flauta"], a:1, trick:true},
];

const shuffle = arr => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

export default function Page() {
  const [screen, setScreen] = useState("start");
  const [idx, setIdx] = useState(0);
  const [tries, setTries] = useState(0);
  const [opts, setOpts] = useState([]);
  const [picked, setPicked] = useState(null);

  const item = QUESTIONS[idx];
  const right = item.o[item.a];

  const load = i => { setIdx(i); setOpts(shuffle(QUESTIONS[i].o)); setPicked(null); };
  const start = reset => { setTries(t => (reset ? 0 : t) + 1); load(0); setScreen("game"); };

  const answer = txt => {
    if (picked !== null) return;
    setPicked(txt);
    if (txt === right) {
      setTimeout(() => {
        if (idx + 1 >= QUESTIONS.length) setScreen("win"); else load(idx + 1);
      }, 600);
    } else {
      navigator.vibrate?.(200);
      setTimeout(() => setScreen("fail"), 1100);
    }
  };

  return (
    <main>
      <h1>Gênio Quiz</h1>

      {screen === "start" && (
        <section className="center">
          <svg className="brain" viewBox="0 0 220 130" aria-hidden="true">
            <path d="M20 80C6 50 30 20 70 22C90 4 135 6 150 24C190 18 214 52 198 82C196 112 150 124 118 114C80 126 30 116 20 80Z" fill="#ccc" stroke="#000" strokeWidth="7" strokeLinejoin="round" />
            <g fill="none" stroke="#000" strokeWidth="3.5" strokeLinecap="round">
              <path d="M45 70C60 50 75 80 90 58" /><path d="M100 40C115 30 125 55 140 42" />
              <path d="M70 98C90 85 105 108 125 92" /><path d="M150 70C165 55 175 80 188 66" /><path d="M110 70C118 62 124 72 132 66" />
            </g>
          </svg>
          <p>Fatos de Futebol e Pagode.</p>
          <p className="small">⚠️ Errou uma? Volta pro início. E fica de olho: tem pegadinha!</p>
          <button className="main" onClick={() => start(true)}>Começar</button>
        </section>
      )}

      {screen === "game" && (
        <section>
          <div className="badge">{idx + 1}</div>
          <div className="meta">Tentativa {tries}</div>
          <div className="bar"><div style={{ width: `${(idx / QUESTIONS.length) * 100}%` }} /></div>
          <div className="cat">{item.c}</div>
          <p className="q">{item.q}</p>
          <div id="opts">
            {opts.map(txt => (
              <button
                key={txt}
                className={picked === null ? "" : txt === right ? "ok" : txt === picked ? "bad" : ""}
                onClick={() => answer(txt)}
              >{txt}</button>
            ))}
          </div>
        </section>
      )}

      {screen === "fail" && (
        <section className="center">
          <div className="msg">❌</div>
          <p>Errou! A resposta certa era: "{right}".</p>
          <p className="small">Você volta para a primeira pergunta.</p>
          <button className="main" onClick={() => start(false)}>Recomeçar</button>
        </section>
      )}

      {screen === "win" && (
        <section className="center">
          <div className="msg">🏆</div>
          <div className="msg">Parabéns Marcos Bairro Nobre! Você é barril</div>
          <p className="small">Concluído em {tries} tentativa{tries > 1 ? "s" : ""}.</p>
          <button className="main" onClick={() => start(true)}>Jogar de novo</button>
        </section>
      )}
    </main>
  );
}
