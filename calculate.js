let inputArray = [];
const display = document.querySelector(".display");
const deleteButton = document.querySelector(".buttonDel");
const clearButton = document.querySelector(".buttonC");
let displayvalue = display.value;
const buttons = Array.from(document.querySelectorAll(".button"));
buttons.forEach((button) => {
    button.addEventListener('click',equationInput)});

const evaluate = document.querySelector(".buttonEnt");
evaluate.addEventListener("click",evaluation);
operands = ["+","-","*","/"];

function evaluation(e){
    splittedStringArr = fullEquation.split("");
    console.log(splittedStringArr)
    operands.forEach ((ope)=>{ 
        if(splittedStringArr.includes(ope,1)){
            ourOperator = ope;
        }})
    if(splittedStringArr.includes(ourOperator)){
        console.log(splittedStringArr.indexOf(ourOperator)); 
        firstNumberArr = splittedStringArr.slice(0,splittedStringArr.indexOf(ourOperator,1));
        secondNumberArr = splittedStringArr.slice(splittedStringArr.indexOf(ourOperator,1)+1,splittedStringArr.indexOf("="));
        if (firstNumberArr.includes('.')||secondNumberArr.includes(".")){
            firstNumber = parseFloat(firstNumberArr.join(""));
            secondNumber = parseFloat(secondNumberArr.join(""));
        }
        else{
            firstNumber = parseInt(firstNumberArr.join(""));
            secondNumber = parseInt(secondNumberArr.join(""));
        }
        display.textContent = operate(firstNumber,ourOperator,secondNumber)
    }}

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
    let setOperands = new Set(operands);
    let clickedButton = e.target.textContent;
    if(inputArray[inputArray.length-1]=="="){
        inputArray = [];
        inputArray.push(display.textContent);
    }
    inputArray.push(clickedButton);
    if(setOperands.has(inputArray[inputArray.length-2]) && setOperands.has(inputArray[inputArray.length-1]) ){
        display.textContent = display.textContent;
        inputArray.pop();
    }
    else{
        display.textContent += clickedButton;
    }
    // deleteButton.addEventListener("click",(e)=>{
    //     inputArray.pop(); 
    //     e.stopPropagation();
    //     console.log(inputArray) 
    // });
    clearButton.addEventListener("click",(e)=>{
        display.textContent = null;
        inputArray = [];
        splittedStringArr = [];
    })
    display.textContent = inputArray.join(""); 
    fullEquation = display.textContent;
    console.log(fullEquation)
}
