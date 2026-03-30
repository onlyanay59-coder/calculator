let inputBox = document.getElementById("inputBox");
let buttons = document.querySelectorAll("button");

let string = "";
let arr = Array.from(buttons);

arr.forEach(button => {
    button.addEventListener("click", (e) => {
        if (e.target.innerHTML === "=") {
            try {
                string = eval(string); 
                inputBox.value = string;
            } catch {
                inputBox.value = "Error";
                string = "";
            }
        } else if (e.target.innerHTML === "ac") {
            string = "";
            inputBox.value = string;
        } else if (e.target.innerHTML === "del") {
            string = string.slice(0, -1);
            inputBox.value = string;
        } else {
            let value = e.target.innerHTML;
            if (value === "x") {
                value = "*";
            }
            string += value;
            inputBox.value = string;
        }
    });
});