import React from 'react'

const App = () => {
  function inputChanging(val){
    console.log(val);
  }


  
  
  return (
    <div>
      <input onChange={function(elem){
        inputChanging(elem.target.value)

      }} type="text" placeholder='Enter name' />

    </div>
  )
}

export default App

//If btnClicked() is there in onclick button then it will executed automatically withiut button being clicked 
//onDoubleclick is also there