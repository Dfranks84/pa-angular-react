import React, { useState } from 'react';
import './App.css';

function App() {
  const [message, setMessage] = useState('');
  const [displayMessage, setDisplayMessage] = useState('Hello World');

  function handleClick() {
    setDisplayMessage(message);
  }

  return (
    <div className="container">
      <h1>React Message Display</h1>
      <p>Dennis Franks Jr.</p>

      <label htmlFor="message">Message to Display</label>

      <input
        id="message"
        type="text"
        value={message}
        onChange={(event) => setMessage(event.target.value)}
      />

      <button onClick={handleClick}>
        Display Message
      </button>

      <h2>{displayMessage}</h2>
    </div>
  );
}

export default App;