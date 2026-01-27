const display = document.querySelector(".display");
let displayvalue = display.value;
const numberButtons = Array.from(document.querySelectorAll(".button"));
numberButtons.forEach((numberButton) => {
    numberButton.addEventListener('click',equationInput)});

const evaluate = document.querySelector(".buttonEnt");
evaluate.addEventListener("mousedown",evaluation);
operands = ["+","-","*","/"];

function evaluation(e){
    splittedStringArr = fullEquation.split("");
    console.log(splittedStringArr)
    operands.forEach ((ope)=>{ 
        if(splittedStringArr.includes(ope)){
            ourOperator = ope;
            console.log(`our operator ${ourOperator}`);
        } 
})
    if(splittedStringArr.includes(ourOperator)){
        console.log(splittedStringArr.indexOf(ourOperator));
        firstNumberArr = splittedStringArr.slice(0,splittedStringArr.indexOf(ourOperator));
        secondNumberArr = splittedStringArr.slice(splittedStringArr.indexOf(ourOperator)+1);
        firstNumber = parseInt(firstNumberArr.join(""));
        secondNumber = parseInt(secondNumberArr.join(""));
        display.textContent = operate(firstNumber,ourOperator,secondNumber)
        
        console.log(displayvalue)
    }
    else if(splittedStringArr.includes("-")){
        console.log(splittedStringArr.indexOf("-"));
        firstNumberArr = splittedStringArr.slice(0,splittedStringArr.indexOf("-"));
        secondNumberArr = splittedStringArr.slice(splittedStringArr.indexOf("-")+1);
        firstNumber = firstNumberArr.join("");
        secondNumber = secondNumberArr.join(""); 
        firstNumber = parseInt(firstNumberArr.join("")); 
        secondNumber = parseInt(secondNumberArr.join(""));

        console.log(firstNumber)
        console.log(secondNumber)
    }
    else if(splittedStringArr.includes("*")){
        console.log(splittedStringArr.indexOf("*"));
        firstNumberArr = splittedStringArr.slice(0,splittedStringArr.indexOf("*"));
        secondNumberArr = splittedStringArr.slice(splittedStringArr.indexOf("*")+1);
        firstNumber = firstNumberArr.join("");
        secondNumber = secondNumberArr.join("");
        firstNumber = parseInt(firstNumberArr.join(""));
        secondNumber = parseInt(secondNumberArr.join(""));

        console.log(firstNumber)
        console.log(secondNumber)
    }
    else if(splittedStringArr.includes("/")){
        console.log(splittedStringArr.indexOf("/"));
        firstNumberArr = splittedStringArr.slice(0,splittedStringArr.indexOf("/"));
        secondNumberArr = splittedStringArr.slice(splittedStringArr.indexOf("/")+1);
        firstNumber = firstNumberArr.join("");
        secondNumber = secondNumberArr.join("");
        if(firstNumber.includes(".")|| secondNumber.includes(".")){
            firstNumber
        }
        firstNumber = parseInt(firstNumberArr.join(""));
        secondNumber = parseInt(secondNumberArr.join(""));

        console.log(firstNumber)
        console.log(secondNumber)
    }

}

function operate (a, operator, b){
    switch (operator){
        case '+':
            return a+b;
        case '-':
            return a-b;
        case '*':
            return a*b;
        case '/':
            return a/b;
    }
}

function equationInput(e){
    let clickedButton = e.target.textContent;
    displayvalue += clickedButton;
    display.textContent+= clickedButton;
    fullEquation = display.textContent;
    console.log(fullEquation)
}
