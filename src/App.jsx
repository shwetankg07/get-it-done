import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const saved = localStorage.getItem('liked')
  let startingLikes = []
  if (saved !== null) {
    startingLikes = JSON.parse(saved)
  }

  const [quote, setQuote] = useState('')
  const [author, setAuthor] = useState('')
  const [loading, setLoading] = useState(false)
  const [liked, setLiked] = useState(startingLikes)
  const [isLiked, setIsLiked] = useState(false)

  async function fetchQuote() {
    setLoading(true)
    setIsLiked(false)
    const res = await fetch('https://dummyjson.com/quotes/random')
    const data = await res.json()
    setQuote(data.quote)
    setAuthor(data.author)
    setLoading(false)
  }

  useEffect(() => {
    fetchQuote()
  }, [])

  function toggleLike() {
    if (isLiked === true) {
      const updated = []
      for (let i = 0; i < liked.length; i++) {
        if (liked[i].quote !== quote) {
          updated.push(liked[i])
        }
      }
      setLiked(updated)
      localStorage.setItem('liked', JSON.stringify(updated))
      setIsLiked(false)
    } else {
      const updated = [...liked, { quote: quote, author: author }]
      setLiked(updated)
      localStorage.setItem('liked', JSON.stringify(updated))
      setIsLiked(true)
    }
  }

  function renderQuoteArea() {
    if (loading === true) {
      return <p className="loading">Finding something inspiring...</p>
    } else {
      return (
        <>
          <p className="quote">"{quote}"</p>
          <p className="author">— {author}</p>
        </>
      )
    }
  }

  function renderLikeButton() {
    if (isLiked === true) {
      return (
        <button onClick={toggleLike} disabled={loading} className="liked">
          ❤️ Liked
        </button>
      )
    } else {
      return (
        <button onClick={toggleLike} disabled={loading}>
          🤍 Like
        </button>
      )
    }
  }

  function renderLikedList() {
    if (liked.length === 0) {
      return null
    } else {
      return (
        <div className="liked-section">
          <h2>❤️ Liked Quotes ({liked.length})</h2>
          <ul>
            {liked.map(function (item, i) {
              return (
                <li key={i}>
                  <span>"{item.quote}"</span>
                  <small>— {item.author}</small>
                </li>
              )
            })}
          </ul>
        </div>
      )
    }
  }

  return (
    <div className="app">
      <h1> Daily Motivation</h1>

      <div className="card">
        {renderQuoteArea()}

        <div className="actions">
          <button onClick={fetchQuote} disabled={loading}>
            New Quote
          </button>
          {renderLikeButton()}
        </div>
      </div>

      {renderLikedList()}
    </div>
  )
}

export default App
