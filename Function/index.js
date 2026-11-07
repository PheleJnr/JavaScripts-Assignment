function Calculate(){
    function add(numberOne, numberTwo){
        return numberOne + numberTwo;
    }

    function subtract(numberOne, numberTwo){
        return numberOne - numberTwo;
    }
    return{
        add,
        subtract
    }

    function getEvenNumbers(array) {
        let newArray = [];
        for (const number of array) {
            if (number % 2 == 0) {
                newArray.push(number);
            }

        }
        return newArray;
    }
    return {
        add,
        subtract,
        getEvenNumbers,
    }


}

module.exports = Calculate;
