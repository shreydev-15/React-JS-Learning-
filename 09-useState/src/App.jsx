import React, { useState } from 'react'

const App = () => {

  const [num, setNum] = useState(0)
  //num is read only and setNum is write only

  function increaseNum() {
    setNum(num+1)
  }
  function decreaseNum() {
    setNum(num-1)
  }
  function jump5Num() {
    setNum(num+5)
  }

  return (
    <div>
      <h1>{num}</h1>
      <button onClick={increaseNum}>increase</button>
      <button onClick={decreaseNum}>decrease</button>
      <button onClick={jump5Num}>Increas by 5</button>
    </div>
  )
}

export default App

// We dont have to directly talk to the browser using DOM we have to use react as mediator 

//useState is a kind of hook where we manage and changing different states and variable of react

//useEffect on the other hand is used for side references that we use in the react like calling of api and responses withiut changing or disturbing the actual lane of react function 

//useRef is used to run a DOM element 

//useContext manages the global context like context api

//useReducer manages kon si cheez kaha pe accessible hai
// managing complex global state

//useMemo and useCallbacks are usefull for optimization and rerendering 