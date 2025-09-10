import { useState } from 'react'
import './App.css'
import { Button } from 'sample-lib'
import 'sample-lib/style.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="card">
      <Button onClick={() => setCount((count) => count + 1)}>
        count is {count}
      </Button>
      <p>
        This button is from the `sample-lib` library.
      </p>
      <Button onClick={() => alert("Another button clicked!")}>
        Another Button
      </Button>
    </div>
  )
}

export default App
