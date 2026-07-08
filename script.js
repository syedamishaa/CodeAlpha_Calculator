
const screen = document.getElementById("screen");
const buttons = document.querySelectorAll(".btn");

let expression = "";

buttons.forEach(button => {

    button.addEventListener("click", () => {

        let value = button.innerText;

        switch(value){

            case "=":
                calculate();
                break;

            case "AC":
                expression = "";
                screen.value = "";
                break;

            case "CE":
                expression = expression.slice(0,-1);
                screen.value = expression;
                break;

            case "pi":
                expression += Math.PI;
                screen.value = expression;
                break;

            case "e":
                expression += Math.E;
                screen.value = expression;
                break;

            case "x^y":
                expression += "**";
                screen.value += "^";
                break;

            case "root":
                expression += "Math.sqrt(";
                screen.value += "√(";
                break;

            case "sin":
                expression += "Math.sin(";
                screen.value += "sin(";
                break;

            case "cos":
                expression += "Math.cos(";
                screen.value += "cos(";
                break;

            case "tan":
                expression += "Math.tan(";
                screen.value += "tan(";
                break;

            case "log":
                expression += "Math.log10(";
                screen.value += "log(";
                break;

            case "x!":
                factorial();
                break;

            case "%":
                expression += "/100";
                screen.value += "%";
                break;

            default:
                expression += value;
                screen.value += value;
        }

    });

});

function calculate(){

    try{

        let result = eval(expression);

        screen.value = result;

        expression = result.toString();

    }

    catch{

        screen.value = "Error";

        expression = "";

    }

}

function factorial(){

    let num = Number(expression);

    if(isNaN(num) || num<0){

        screen.value="Error";

        expression="";

        return;

    }

    let fact=1;

    for(let i=1;i<=num;i++){

        fact*=i;

    }

    screen.value=fact;

    expression=fact.toString();

}