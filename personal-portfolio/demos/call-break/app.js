const { useState } = React;

const SUITS = ["♠", "♥", "♦", "♣"];
const RANKS = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"];
const NAMES = ["You", "Bot 1", "Bot 2", "Bot 3"];
const rankValue = (rank) => RANKS.indexOf(rank);
const isRed = (card) => card.suit === "♥" || card.suit === "♦";

function shuffledDeck() {
  const cards = SUITS.flatMap((suit) =>
    RANKS.map((rank) => ({ suit, rank, id: rank + suit })),
  );
  for (let i = cards.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return cards;
}

function legalCards(hand, trick) {
  if (!trick.length) return hand;
  const leadSuit = trick[0].card.suit;
  const matching = hand.filter((card) => card.suit === leadSuit);
  return matching.length ? matching : hand;
}

function winningPlayer(trick) {
  const leadSuit = trick[0].card.suit;
  let best = trick[0];
  for (const play of trick.slice(1)) {
    const card = play.card;
    const bestCard = best.card;
    const beatsBest =
      (card.suit === "♠" && bestCard.suit !== "♠") ||
      (card.suit === bestCard.suit && rankValue(card.rank) > rankValue(bestCard.rank));
    if (beatsBest) best = play;
  }
  return best.player;
}

function finishTrick(game) {
  const winner = winningPlayer(game.trick);
  game.tricksWon[winner] += 1;
  game.leader = winner;
  game.currentPlayer = winner;
  const roundFinished = game.hands.every((hand) => hand.length === 0);
  if (roundFinished) {
    const roundPoints = game.tricksWon.map((won, i) => {
      const bid = game.bids[i];
      return Number((won >= bid ? bid + (won - bid) / 10 : -bid).toFixed(1));
    });
    game.totals = game.totals.map((total, i) =>
      Number((total + roundPoints[i]).toFixed(1)),
    );
    game.roundPoints = roundPoints;
    game.phase = "done";
    game.message = "All 13 tricks are complete. Check the round scores below.";
  } else {
    game.phase = "between";
    game.message = NAMES[winner] + " won the trick and will lead the next one.";
  }
  return game;
}

// Bots play in order until it is the human player's turn or the trick ends.
function playBots(source) {
  const game = {
    ...source,
    hands: source.hands.map((hand) => [...hand]),
    tricksWon: [...source.tricksWon],
    trick: [...source.trick],
    totals: [...source.totals],
  };
  while (game.phase === "play" && game.currentPlayer !== 0) {
    const player = game.currentPlayer;
    const options = legalCards(game.hands[player], game.trick);
    if (!options.length) break;
    const card = options[Math.floor(Math.random() * options.length)];
    game.hands[player] = game.hands[player].filter((item) => item.id !== card.id);
    game.trick.push({ player, card });
    if (game.trick.length === 4) return finishTrick(game);
    game.currentPlayer = (player + 1) % 4;
  }
  return game;
}

function makeRound(humanBid, totals) {
  const deck = shuffledDeck();
  const hands = Array.from({ length: 4 }, (_, player) =>
    deck
      .slice(player * 13, (player + 1) * 13)
      .sort((a, b) => SUITS.indexOf(a.suit) - SUITS.indexOf(b.suit) || rankValue(a.rank) - rankValue(b.rank)),
  );
  const bids = [
    humanBid,
    1 + Math.floor(Math.random() * 5),
    1 + Math.floor(Math.random() * 5),
    1 + Math.floor(Math.random() * 5),
  ];
  return {
    hands,
    bids,
    tricksWon: [0, 0, 0, 0],
    totals: [...totals],
    roundPoints: null,
    trick: [],
    leader: 0,
    currentPlayer: 0,
    phase: "play",
    message: "Your turn. Play any card to lead the first trick. Spades are trump.",
  };
}

function App() {
  const [bid, setBid] = useState(3);
  const [game, setGame] = useState(null);

  function deal() {
    setGame(makeRound(bid, game ? game.totals : [0, 0, 0, 0]));
  }

  function playCard(card) {
    setGame((previous) => {
      if (!previous || previous.phase !== "play" || previous.currentPlayer !== 0) return previous;
      const allowed = legalCards(previous.hands[0], previous.trick);
      if (!allowed.some((item) => item.id === card.id)) {
        return { ...previous, message: "You must follow the suit that was led if you have a card in that suit." };
      }
      const next = {
        ...previous,
        hands: previous.hands.map((hand, i) =>
          i === 0 ? hand.filter((item) => item.id !== card.id) : [...hand],
        ),
        trick: [...previous.trick, { player: 0, card }],
      };
      if (next.trick.length === 4) return finishTrick(next);
      next.currentPlayer = 1;
      next.message = "The other players are choosing their cards…";
      return playBots(next);
    });
  }

  function nextTrick() {
    setGame((previous) => {
      if (!previous || previous.phase !== "between") return previous;
      const next = { ...previous, trick: [], phase: "play" };
      next.currentPlayer = next.leader;
      next.message = NAMES[next.leader] + " leads this trick.";
      return playBots(next);
    });
  }

  const h = React.createElement;
  const current = game && game.phase === "play" && game.currentPlayer === 0;
  const playable = game && current ? legalCards(game.hands[0], game.trick) : [];

  return h("main", { className: "app" },
    h("div", { className: "top" },
      h("div", null,
        h("p", { className: "muted" }, "CARD GAME · FOUR-PLAYER TRICK-TAKING"),
        h("h1", null, "Call Break ♠"),
      ),
      h("a", { href: "../../index.html#projects" }, "← Back to portfolio"),
    ),
    h("section", { className: "panel" },
      h("div", { className: "score" },
        (game ? game.totals : [0, 0, 0, 0]).map((score, i) =>
          h("span", { key: i }, NAMES[i] + ": " + score.toFixed(1) + " points"),
        ),
      ),
      h("p", { className: "message", role: "status" },
        game ? game.message : "Deal the cards, choose your call, and play 13 tricks.",
      ),
      !game || game.phase === "done"
        ? h("div", { className: "actions" },
            h("label", null, "Your bid: ",
              h("select", { value: bid, onChange: (event) => setBid(Number(event.target.value)) },
                Array.from({ length: 13 }, (_, i) =>
                  h("option", { key: i + 1, value: i + 1 }, String(i + 1)),
                ),
              ),
            ),
            h("button", { className: "btn", onClick: deal }, game ? "Deal next round" : "Deal cards"),
          )
        : null,
      game && h("div", { className: "score round-info" },
        game.bids.map((value, i) => h("span", { key: i }, NAMES[i] + " bid: " + value)),
        game.tricksWon.map((value, i) => h("span", { key: "won-" + i }, NAMES[i] + " tricks: " + value)),
      ),
      game && game.phase === "between" && h("button", { className: "btn", onClick: nextTrick }, "Next trick →"),
      game && game.phase === "done" && h("div", { className: "round-results" },
        h("h2", null, "Round results"),
        game.roundPoints.map((points, i) =>
          h("p", { key: i }, NAMES[i] + ": " + game.tricksWon[i] + " tricks · " +
            (points > 0 ? "+" : "") + points.toFixed(1) + " points"),
        ),
      ),
    ),
    game && h("section", { className: "panel" },
      h("div", { className: "table" },
        h("div", { className: "seat", style: { gridColumn: 2 } },
          NAMES[1], h("strong", null, "Cards: " + game.hands[1].length),
        ),
        h("div", { className: "seat" },
          NAMES[2], h("strong", null, "Cards: " + game.hands[2].length),
        ),
        h("div", { className: "center" },
          game.trick.length
            ? game.trick.map((play) =>
                h("div", { className: "played-card", key: play.player },
                  h("small", null, NAMES[play.player]),
                  h("span", { className: "trick-card " + (isRed(play.card) ? "red" : "") },
                    play.card.rank + play.card.suit,
                  ),
                ),
              )
            : "Trick table",
        ),
        h("div", { className: "seat" },
          NAMES[3], h("strong", null, "Cards: " + game.hands[3].length),
        ),
        h("div", { className: "seat you" },
          "YOU", h("strong", null, "Cards: " + game.hands[0].length),
          h("small", null, current ? "Your turn" : game.phase === "play" ? "Waiting" : ""),
        ),
      ),
    ),
    game && h("section", { className: "panel" },
      h("strong", null, "Your hand — select a card"),
      h("div", { className: "hand" },
        game.hands[0].map((card) =>
          h("button", {
            key: card.id,
            type: "button",
            className: "card " + (isRed(card) ? "red" : ""),
            onClick: () => playCard(card),
            disabled: !current || !playable.some((item) => item.id === card.id),
            title: card.rank + card.suit,
          }, card.rank, h("br"), card.suit),
        ),
      ),
    ),
    h("p", { className: "rules" },
      "Rules: four players receive 13 cards each. Each player bids how many tricks they expect to win. The player who wins a trick leads the next one. Follow the leading suit whenever possible; a spade can trump another suit. If you meet your bid, you earn your bid plus 0.1 for each extra trick. If you miss it, you lose your bid. The bots use simple automatic card choices.",
    ),
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(App));
