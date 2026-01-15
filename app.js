
var screenDiv = document.getElementById("screen"); 
var historyDiv = document.getElementById("history"); 

function editScreen(data) {
    
    if (data == 'C') {
        screenDiv.innerText = '';
        return;
    }

   
    if (data == 'del') {
        var textLength = screenDiv.innerText.length;
        screenDiv.innerText = screenDiv.innerText.slice(0, textLength - 1);
        return;
    }

    
    screenDiv.innerText += data;
}

function calculate() {
    var expression = screenDiv.innerText;
    
    
    var result = eval(expression);
    historyDiv.innerHTML += expression + " = " + result + "<br>";
    screenDiv.innerText = result;
}