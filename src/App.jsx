import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [theme, setTheme] = useState("light");

  useEffect(() => { document.body.className = theme;}, [theme]);
  
  useEffect(() => {
    if (count === 10) {
      alert('🎉 Hurray! You reached 10 😃')
    }
    else if (count === 50) {
      alert('🎉 Amazing! You reached 50 🔥')
    }
    else if (count === 100) {
      alert('🎉 Mind blowing! You reached 100 🥳')
    }
  }, [count]);

  const toggleTheme = () => {
    if (theme === 'light') setTheme("dark");
    else setTheme("light");
  };

  return (
    <div className='app'>
      <div className={`${theme}`}>
        <button
        className='btn'
        onClick={toggleTheme}
        >Switch Theme</button>

        <h1 className='disp'>Counter : {count}</h1>

        <div className='btn-grp'>
          <button
          className='btn'
          onClick={() => setCount(count+1)}
          >Increment</button>
          <button
          className='btn'
          disabled={count === 0}
          onClick={() => setCount(count-1)}
          >Decrement</button>
          <button
          className='btn'
          onClick={() => setCount(0)}>Reset</button>
        </div>
      </div>
    </div>
  )
}

export default App
