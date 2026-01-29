import { useState } from "react"

export const MyCounterApp = () => {

    const [counter, setcounter] = useState(5)

    const handleAdd = () => {
        setcounter(counter + 1);
    }

    const handleSubstract = () => {
        setcounter((prevState) => prevState - 1)
    }

    const handleReset = () => {
        setcounter(5);
    }
    return (
        <div
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
        >
            <h1> counter: {counter}</h1>

            <div style={{ display: 'flex', gap: '10px' }}>
                <button onClick={handleAdd}>+1</button>
                <button onClick={handleSubstract}>-1</button>
                <button onClick={handleReset}>Reset</button>
            </div>

        </div>
    )

}

export default MyCounterApp
