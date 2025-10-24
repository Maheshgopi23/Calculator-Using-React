import './App.css';
import Keypad from './keypad.js'
import React from 'react';

function App()
{
  let[input,setInput] = React.useState("");
  function handleClick(value)
  {
    if(input === "Error")
    {
      setInput(value);
    }
    else
    {
      setInput(input + value);
    }
  }
  function calculateResult(value)
  {
    if (input === "Error" || input.trim() === "")
    {
      setInput("Error");
      return;
    }
    try{
      let result = eval(input);
      setInput(result.toString());
    }
    catch(error)
    {
      setInput("Error");
    }
  }

  function backspace()
  {
    setInput(input.slice(0, -1));
  }

  function clearInput()
  {
    setInput("");
  }

  return(
    
      <div className="container">
        <div className='sensor'>/    /    /    /    /    /    /    /    /    /    /    /    /    /    /    /    /    /    /    /    /</div>
        <h1>Calculator</h1>
        <div className='calculator'>
          <input type='text' className='calculator-screen' value={input}/>
          <Keypad handleClick = {handleClick} calculateResult={calculateResult} clearInput = {clearInput} backspace = {backspace}/>
        </div>
      </div>
   
    
  );
}

export default App;
