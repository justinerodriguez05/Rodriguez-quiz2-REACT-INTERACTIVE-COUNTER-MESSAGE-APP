import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [message, setMessage] = useState('')

  return (
    <div className="app">
      <h1>Counter App</h1>

      <section className="counter-section">
        <p className="count-display">Count: {count}</p>
        <div className="button-group">
          <button type="button" onClick={() => setCount((c) => c + 1)}>
            Increase
          </button>
          <button type="button" onClick={() => setCount((c) => c - 1)}>
            Decrease
          </button>
          <button type="button" onClick={() => setCount(0)}>
            Reset
          </button>
        </div>
        {count >= 5 && <p className="goal">Goal Reached!</p>}
      </section>

      <section className="message-section">
        <label htmlFor="message-input">Custom message</label>
        <input
          id="message-input"
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your message..."
        />
        <p className="live-message">
          {message ? message : 'Your message will appear here as you type.'}
        </p>
      </section>
    </div>
  )
}

export default App
