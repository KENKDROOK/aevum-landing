// Create this → Toggle.jsx
import { useState } from "react"

function Toggle() {
  const [show, setShow] = useState(false)

  return (
    <div>
      <button onClick={() => setShow(!show)}>
        {show ? "Hide" : "Show"}
      </button>
      {show && <p>I am visible now!</p>}
    </div>
  )
}

export default Toggle