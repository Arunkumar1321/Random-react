import { useState } from "react"

const Random = () => {
    const [ran, setran] = useState(0) // set the initial value as 0 for usestate
    const handleRandom = () => {
        setran(Math.floor(Math.random() * 100) + 1) // For gernerating random number
    }
    return (<div className="overlay">
        <div className="card">
            {
                ran === 0 ? <h1 className="card__ini">"No Number Generated Yet"</h1> : <h1 className="card__title">Random Number Generator</h1> // for conditional rendering
            }
            <div>
                <h1 className=" card__number">{ran}</h1>
                <button onClick={handleRandom} className="card__button">Random Number</button>
            </div>
        </div>
    </div>
    )
}
export default Random