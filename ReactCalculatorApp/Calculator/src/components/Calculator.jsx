import {useState, useEffect} from 'react'
import Button from './Button'
import Display from './Display'
import './Calculator.css'

function Calculator() {

    const [display, setDisplay] = useState('0')
    const [firstNumber, setFirstNumber] = useState(null)
    const [operator, setOperator] = useState(null)
    const [isNewNumber, setIsNewNumber] = useState(false)

    useEffect(() => {
        function handleKeyDown(event) {
            if (/^[0-9]$/.test(event.key)) {
                enterDigit(event.key)
            }

            if (event.key === '+') {
                chooseOperator('+')
            }

            if (event.key === '-') {
                chooseOperator('−')
            }

            if (event.key === '*') {
                chooseOperator('×')
            }

            if (event.key === '/') {
                chooseOperator('÷')
            }

            if (event.key === 'Enter' || event.key === '=') {
                calculateResult()
            }

        }

        window.addEventListener('keydown', handleKeyDown)

        return () => {
            window.removeEventListener('keydown', handleKeyDown)
        }
    }, [display, isNewNumber, firstNumber, operator])

    function chooseOperator(selectedOperator) {
        let result = Number(display)

        if (operator !== null && !isNewNumber) {
            const secondNumber = Number(display)

            if (operator === '+') {
                result = firstNumber + secondNumber
            }

            if (operator === '−') {
                result = firstNumber - secondNumber
            }

            if (operator === '×') {
                result = firstNumber * secondNumber
            }

            if (operator === '÷') {
                if (secondNumber === 0) {
                    setDisplay('Error')
                    setFirstNumber(null)
                    setOperator(null)
                    setIsNewNumber(true)
                    return
                }

                result = firstNumber / secondNumber
            }
        }

        setFirstNumber(result)
        setOperator(selectedOperator)
        setDisplay('0')
        setIsNewNumber(false)
    }

    function calculateResult(){
        const secondNumber = Number(display)

        if (operator === '+') {
            setDisplay(String(firstNumber + secondNumber))
        }

        if (operator === '−') {
            setDisplay(String(firstNumber - secondNumber))
        }

        if (operator === '×') {
            setDisplay(String(firstNumber * secondNumber))
        }

        if (operator === "÷" ) {

            if (secondNumber === 0) {
                setDisplay('Error')
            }else {
                setDisplay(String(firstNumber / secondNumber))
            }
        }
        setIsNewNumber(true)
    }

    function enterDigit(digit){
        if (isNewNumber || display === '0' || display === 'Error') {
            setDisplay(digit)
        }else {
            setDisplay(display + digit)
        }
        setIsNewNumber(false)
    }

    function enterDecimal(){

        if (isNewNumber || display === 'Error') {
            setDisplay('0.')
            setIsNewNumber(false)

        }else if (!display.includes('.')) {
            setDisplay(display + '.')
        }
    }

    return (
        <div className ="calculator-grid">
            <Display value={display} />

            <Button
                value="AC"
                className="clear"
                onClick={() => {
                    setDisplay('0')
                    setFirstNumber(null)
                    setOperator(null)
                    setIsNewNumber(false)
                }}
            />
            <Button
                value="⌫"
                onClick={() => setDisplay(display.length > 1 ? display.slice(0, -1) : '0')}
            />
            <Button
                value="%"
                onClick={() => setDisplay(String(Number(display) / 100 ))}
            />
            <Button
                value="÷"
                className="operator"
                onClick={() => chooseOperator("÷")}
            />

            <Button
                value="7"
                onClick={() => enterDigit('7')}
            />
            <Button
                value="8"
                onClick={() => enterDigit('8')}
            />
            <Button
                value="9"
                onClick={() => enterDigit('9')}
            />
            <Button
                value="×"
                className="operator"
                onClick={() => chooseOperator('*')}
            />

            <Button
                value="4"
                onClick={() => enterDigit('4')}
            />
            <Button
                value="5"
                onClick={() => enterDigit('5')}
            />
            <Button
                value="6"
                onClick={() => enterDigit('6')}
            />
            <Button
                value="−"
                className="operator"
                onClick={() => chooseOperator('-')}
            />

            <Button
                value="1"
                onClick={() => enterDigit('1')}
            />
            <Button
                value="2"
                onClick={() => enterDigit('2')}
            />
            <Button
                value="3"
                onClick={() => enterDigit('3')}
            />
            <Button
                value="+"
                className="operator"
                onClick={() => chooseOperator('+')}
            />

            <Button
                value="0"
                onClick={() => enterDigit('0')}
            />

            <Button
                value="."
                onClick={enterDecimal}
            />

            <Button
                value="="
                className="operator"
                onClick={calculateResult}
            />
        </div>
    )
}

export default Calculator
