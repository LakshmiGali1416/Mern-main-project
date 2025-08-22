import React, { useState } from 'react';


const Rating = () => {
  const [currentLine, setCurrentLine] = useState('');
  const [ratings, setRatings] = useState([]);

  const pickupLines = [
    "Are you a magician? Because whenever I look at you, everyone else disappears.",
    "Is your name Wi-Fi? Because I'm feeling a strong connection.",
    "Do you have a name, or can I call you mine?",
    "Are you French? Because Eiffel for you.",
    "Do you like Star Wars? Because Yoda one for me.",
    "If you were a vegetable, you’d be a cute-cumber!",
    "Do you believe in love at first sight—or should I walk by again?",
    "Are you Google? Because you’ve got everything I’m searching for.",
    "Are you a hacker? Because you just cracked my heart.",
    "Are you gravity? Because you’ve got me falling for you.",
    "Are you a black hole? Because you just sucked me in.",

"You must be the square root of -1, because you can’t be real.",

"Are you a carbon sample? Because I want to date you.",

"I must be a DNA helicase, because I’m unzipping your genes.",

"Are you Wi-Fi? Because I’m feeling a strong connection.",

"Are you from the periodic table? Because you’re my favorite element.",

"You must be made of copper and tellurium, because you’re Cu-Te.",

"Are you a software update? Because you just made my life better.",

"If I were an enzyme, I’d be DNA polymerase so I could unzip your genes.",

"Are you a 1 or a 0? Because you've got my binary heart racing.",

"Do you have 11 protons? Because you're sodium fine.",

"You must be Google, because you’ve got everything I’m searching for.",

"Are you an algorithm? Because you complete me.",

"Do you believe in parallel universes? Because in every one of them, I’m in love with you.",

"Are you a neural net? Because my heart activates every time I see you.",

"Are you an IDE? Because you auto-complete me.",

"I wish I was your derivative, so I could lie tangent to your curves.",

"You're like a 3D printer, because you make my dreams real.",

"Are you a stack? Because I’m pushing all my love to you.",

"Are you an exception? Because you just broke my code.",

"Are you light? Because you make my life brighter and faster.",

"Are you a quantum bit? Because you exist in every state I want.",

"Are you Pi? Because you're irrationally attractive.",

"You're like Newton's First Law — you keep my heart in motion.",
 "Are you a magician? Because whenever I look at you, everyone else disappears.",
    "If you were a triangle, you’d be acute one!",
   

"Do you have a map? I just got lost in your eyes.",

"If you were a vegetable, you'd be a cute-cumber.",

"Are you a parking ticket? Because you’ve got FINE written all over you.",

"Are you the cheese to my macaroni? Because we’re better together.",

"Are you an interior decorator? Because when I saw you, the entire room became beautiful.",

"Do you like raisins? How about a date?",

"Are you a campfire? Because you're hot and I want s'more.",

"Are you my phone charger? Because without you, I’d die.",

"Is your name Google? Because you have everything I’ve been searching for.",

"Do you have a Band-Aid? Because I just scraped my knee falling for you.",

"Is your dad a boxer? Because you’re a knockout!",

"Are you the ocean? Because I’m lost at sea.",

"Are you from Tennessee? Because you’re the only ten I see.",

"If beauty were a crime, you’d be serving a life sentence.",

"Do you have sunburn, or are you always this hot?",

"You're like a cloud. When you disappear, it’s a beautiful day.",

"Are you a loan from a bank? Because you have my interest!",

"Can you lend me a kiss? I promise I’ll give it back.",

"Are you made of glue? Because I’m stuck on you.",

"Are you a snowflake? Because you’re one of a kind.",

"Do you have an eraser? Because I can't get you out of my mind.",

"If kisses were snowflakes, I’d send you a blizzard."
    
  ];

  const generateLine = () => {
    const randomLine = pickupLines[Math.floor(Math.random() * pickupLines.length)];
    setCurrentLine(randomLine);
  };

  const rateLine = (score) => {
    if (!currentLine) return alert("Please generate a line first!");

    const newRating = { line: currentLine, score };
    setRatings([...ratings, newRating]);
    setCurrentLine('');
  };

  const removeRating = (index) => {
    const newRatings = ratings.filter((_, i) => i !== index);
    setRatings(newRatings);
  };

  const averageRating = ratings.length === 0
    ? 0.0
    : (ratings.reduce((sum, item) => sum + item.score, 0) / ratings.length).toFixed(1);

  return (
    <section id="rate" className="py-5" style={{ background: "linear-gradient(135deg, #fceabb, #f8b500)" }}>
      <div className="container">
        <div className="card shadow-lg p-5 border-0 rounded-4 mx-auto" style={{
          background: "rgba(255, 255, 255, 0.85)",
          backdropFilter: "blur(8px)",
          maxWidth: "850px"
        }}>
          <h2 className="text-center text-dark fw-bold mb-4">
            <i className="bi bi-star-fill text-warning me-2"></i>Rate Pick-Up Lines
          </h2>

          <div className="text-center mb-4">
            <button className="btn btn-lg btn-outline-success mx-2" onClick={() => rateLine(5)}>😍</button>
            <button className="btn btn-lg btn-outline-primary mx-2" onClick={() => rateLine(4)}>😊</button>
            <button className="btn btn-lg btn-outline-warning mx-2" onClick={() => rateLine(3)}>😐</button>
            <button className="btn btn-lg btn-outline-danger mx-2" onClick={() => rateLine(1)}>🙄</button>
          </div>

          <div className="text-center mb-3">
            <button className="btn btn-danger px-4 py-2 shadow-sm" onClick={generateLine}>
              🎲 Generate New Line
            </button>
            <p className="mt-3 fs-5 fw-semibold">{currentLine}</p>
          </div>

          <p className="text-center text-muted fs-5 mb-4">
            Average Rating: <strong>{averageRating}</strong>
          </p>

          <div>
            <h5 className="text-dark fw-semibold">📋 Your Ratings</h5>
            <ul className="list-group mb-4 rounded-3 overflow-auto" style={{ maxHeight: "200px" }}>
              {ratings.map((item, index) => (
                <li key={index} className="list-group-item d-flex justify-content-between align-items-center">
                  {item.line}
                  <span className="badge bg-secondary me-3">Rating: {item.score}</span>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => removeRating(index)}>
                    <i className="bi bi-x-lg"></i>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Rating;
