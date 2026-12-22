function calculate(operation) {
    const val1 = document.getElementById("num1").value;
    const val2 = document.getElementById("num2").value;
    const resultBox = document.getElementById("result-box");

    if (val1 === "" || val2 === "") {
        resultBox.textContent = "Please enter both numbers.";
        resultBox.style.color = "#b91c1c";
        return;
    }

    const num1 = parseFloat(val1);
    const num2 = parseFloat(val2);
    let output;

    if (operation === "add") {
        output = num1 + num2;
    } else if (operation === "sub") {
        output = num1 - num2;
    } else if (operation === "mul") {
        output = num1 * num2;
    } else if (operation === "div") {
        if (num2 === 0) {
            resultBox.textContent = "Cannot divide by zero!";
            resultBox.style.color = "#b91c1c";
            return;
        }
        output = num1 / num2;
    }

    resultBox.style.color = "#16325c";
    resultBox.textContent = "Result: " + Number(output.toFixed(4));
}

function clearFields() {
    document.getElementById("num1").value = "";
    document.getElementById("num2").value = "";
    const resultBox = document.getElementById("result-box");
    resultBox.style.color = "#1e293b";
    resultBox.textContent = "Result will appear here";
}