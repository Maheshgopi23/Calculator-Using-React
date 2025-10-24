function Keypad(props)
{
    return(
        <div className="keypad">
            <div className="row">
                <button className="fun-key" onClick={() => props.clearInput()}>C</button>
                <button className="operator" onClick={() => props.backspace()}><i class="bi bi-backspace"></i></button>
                <button className="operator" onClick={() => props.handleClick("%")}>%</button>
                <button className="operator" onClick={() => props.handleClick("/")}>/</button>
            </div>
            <div className="row">
                <button className="digit" onClick={() => props.handleClick("7")}>7</button>
                <button className="digit" onClick={() => props.handleClick("8")}>8</button>
                <button className="digit" onClick={() => props.handleClick("9")}>9</button>
                <button className="operator" onClick={() => props.handleClick("*")}>*</button>
            </div>
            <div className="row">
                <button className="digit" onClick={() => props.handleClick("4")}>4</button>
                <button className="digit" onClick={() => props.handleClick("5")}>5</button>
                <button className="digit" onClick={() => props.handleClick("6")}>6</button>
                <button className="operator" onClick={() => props.handleClick("-")}>-</button>                
            </div>
            <div className="row">
                <button className="digit" onClick={() => props.handleClick("1")}>1</button>
                <button className="digit" onClick={() => props.handleClick("2")}>2</button>
                <button className="digit" onClick={() => props.handleClick("3")}>3</button>
                <button className="operator" onClick={() => props.handleClick("+")}>+</button>
            </div>
            <div className="row">
                <button className="digit" onClick={() => props.handleClick(".")}>.</button>
                <button className="digit" onClick={() => props.handleClick("0")}>0</button>
                <button className="digit" onClick={() => props.handleClick("00")}>00</button>
                <button className="fun-key" onClick={() => props.calculateResult(props.input)}>=</button>
            </div>
        </div>
    );
}
export default Keypad;