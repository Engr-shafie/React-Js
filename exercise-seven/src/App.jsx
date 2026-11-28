import MouseTracker from "./MouseTracker"
import { useState } from "react"

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <MouseTracker />
    </>
  )
}

export default App
