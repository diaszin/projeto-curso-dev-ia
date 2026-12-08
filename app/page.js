import Fireworks from "./LazyFireworks";

const WEB = [
  ["Gênio Quiz 1", "https://www.genioquiz.com.br/genio-quiz-1/"],
  ["Gênio Quiz 2", "https://www.genioquiz.com.br/genio-quiz-2/"],
  ["Gênio Quiz 3", "https://www.genioquiz.com.br/genio-quiz-3/"],
  ["Gênio Quiz 4", "https://www.genioquiz.com.br/genio-quiz-4/"],
  ["Gênio Quiz 5", "https://www.genioquiz.com.br/genio-quiz-5/"],
  ["Gênio Quiz 6", "https://www.genioquiz.com.br/genio-quiz-6/"],
  ["Gênio Quiz 7", "https://www.genioquiz.com.br/genio-quiz-7/"],
  ["Gênio Quiz 8", "https://www.genioquiz.com.br/genio-quiz-8/"],
  ["Gênio Quiz 9", "https://www.genioquiz.com.br/genio-quiz-9/"],
  ["Gênio Quiz 10", "https://www.genioquiz.com.br/genio-quiz-10/"],
  ["Gênio Quiz 11", "https://www.genioquiz.com.br/genio-quiz-11/"],
  ["Gênio Quiz 12", "https://www.genioquiz.com.br/genio-quiz-12/"],
  ["Gênio Quiz 13", "https://www.genioquiz.com.br/genio-quiz-13/"],
  ["Gênio Quiz 14 2", "https://www.genioquiz.com.br/genio-quiz-14-2/"],
  ["Gênio Quiz 15", "https://www.genioquiz.com.br/genio-quiz-15/"],
  ["Gênio Quiz Animals", "https://www.genioquiz.com.br/genio-quiz-animals/"],
  ["Gênio Quiz Animes", "https://www.genioquiz.com.br/genio-quiz-animes/"],
  [
    "Gênio Quiz Copa Do Mundo 2018",
    "https://www.genioquiz.com.br/genio-quiz-copa-do-mundo-2018/",
  ],
  [
    "Gênio Quiz Escola De Gênios",
    "https://www.genioquiz.com.br/genio-quiz-escola-de-genios/",
  ],
  [
    "Gênio Quiz Felipe Neto",
    "https://www.genioquiz.com.br/genio-quiz-felipe-neto/",
  ],
  [
    "Gênio Quiz Fortnite Battle Royale",
    "https://www.genioquiz.com.br/genio-quiz-fortnite-battle-royale/",
  ],
  ["Gênio Quiz Futebol", "https://www.genioquiz.com.br/genio-quiz-futebol/"],
  ["Gênio Quiz Games", "https://www.genioquiz.com.br/genio-quiz-games/"],
  ["Gênio Quiz Got", "https://www.genioquiz.com.br/genio-quiz-got/"],
  [
    "Gênio Quiz Harry Potter",
    "https://www.genioquiz.com.br/genio-quiz-harry-potter/",
  ],
  ["Gênio Quiz Heroes", "https://www.genioquiz.com.br/genio-quiz-heroes/"],
  [
    "Gênio Quiz Jazzghost",
    "https://www.genioquiz.com.br/genio-quiz-jazzghost/",
  ],
  [
    "Gênio Quiz League Of Legends",
    "https://www.genioquiz.com.br/genio-quiz-league-of-legends/",
  ],
  ["Gênio Quiz Memes", "https://www.genioquiz.com.br/genio-quiz-memes/"],
  ["Gênio Quiz Naruto", "https://www.genioquiz.com.br/genio-quiz-naruto/"],
  ["Gênio Quiz Natal", "https://www.genioquiz.com.br/genio-quiz-natal/"],
  [
    "Gênio Quiz One Piece",
    "https://www.genioquiz.com.br/genio-quiz-one-piece/",
  ],
  ["Gênio Quiz Paises", "https://www.genioquiz.com.br/genio-quiz-paises/"],
  ["Gênio Quiz Poke", "https://www.genioquiz.com.br/genio-quiz-poke/"],
  ["Gênio Quiz Poke 2", "https://www.genioquiz.com.br/genio-quiz-poke-2/"],
  ["Gênio Quiz Reverse", "https://www.genioquiz.com.br/genio-quiz-reverse/"],
  [
    "Gênio Quiz Rick And Morty",
    "https://www.genioquiz.com.br/genio-quiz-rick-and-morty/",
  ],
  ["Gênio Quiz Science", "https://www.genioquiz.com.br/genio-quiz-science/"],
  [
    "Gênio Quiz The Walking Dead",
    "https://www.genioquiz.com.br/genio-quiz-the-walking-dead/",
  ],
  [
    "Gênio Quiz Youtubers",
    "https://www.genioquiz.com.br/genio-quiz-youtubers/",
  ],
  [
    "Gênio Quiz Youtubers 3",
    "https://www.genioquiz.com.br/genio-quiz-youtubers-3/",
  ],
  ["Gênio Quiz Yu Gi Oh", "https://www.genioquiz.com.br/genio-quiz-yu-gi-oh/"],
  ["Jazzghost Quiz", "https://www.genioquiz.com.br/jazzghost-quiz/"],
  ["Jegue Quiz", "https://www.genioquiz.com.br/jegue-quiz/"],
  ["Super Quiz Futebol", "https://www.genioquiz.com.br/super-quiz-futebol/"],
  [
    "Gênio Quiz Dragon Ball Z",
    "https://www.genioquiz.com.br/genio-quiz-dragon-ball-z/",
  ],
];

function Links({ items }) {
  return (
    <ul className="links">
      {items.map(([nome, url]) => (
        <li key={url}>
          <a href={url} target="_blank" rel="noopener noreferrer">
            {nome}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <main className="center wide">
      <Fireworks />
      <div className="construction" aria-hidden="true">
        🚧
      </div>
      <h1>Página quebrada</h1>
      <p className="msg">Os mais customizado gênio quiz de todos os tempos</p>
      <h2>Gênio Quiz de André Birnfeld</h2>
      <Links items={WEB} />
    </main>
  );
}
