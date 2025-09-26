let button = document.getElementById("btn");
let result = document.getElementById("result");

button.addEventListener("click", (e) => {
    e.preventDefault();
    result.style.display = "block";
    check();
});

function check() {
    let number = parseInt(document.getElementById("number").value); // convert to number
    let original = number;
    let reversed = 0;

    while (number !== 0) {
        let digit = number % 10;                // last digit
        reversed = reversed * 10 + digit;       // build reversed number
        number = Math.floor(number / 10);       // remove last digit
    }

    if (original === reversed) {
        result.textContent = `${original} is a Palindrome number ✅`;
        result.className = "result";
    } else {
        result.textContent = `${original} is not a Palindrome number ❌`;
        result.className = "active";
    }
}
