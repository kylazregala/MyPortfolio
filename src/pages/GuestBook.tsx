
import { useState } from "react";

function GuestBook() {
  const [waves, setWaves] = useState(0);
  const [name, setName] = useState("");

  const greeting = name.trim()
    ? `Hi, ${name.trim()}! Thank you for visiting my portfolio. 😊`
    : "Hi, Visitor! Welcome to my portfolio.";

  return (
    <main>
      <h1>GuestBook</h1>

      <p>
        Thank you for visiting my portfolio!
        Feel free to leave a little wave and let me know you stopped by.
      </p>

      <div className="card">
        <h3>Send Me a Wave!</h3>

        <p>
          Click the button below to let me know you're here.
        </p>

        <button onClick={() => setWaves(waves + 1)}>
          👋 Wave at Me!
        </button>

        <p>
          Total Guest Waves: {waves}
        </p>
      </div>

      <div className="card">
        <h3>Personalized Greeting</h3>

        <label htmlFor="visitorName">What's your name? </label>

        <input
          id="visitorName"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
        />

        <p>{greeting}</p>
      </div>
    </main>
  );
}

export default GuestBook;
