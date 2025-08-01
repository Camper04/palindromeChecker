const input = document.getElementById("text-input");
const checkButton = document.getElementById("check-btn");
const result = document.getElementById("result");

function cleanString(string) {
    return string.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function reverseString(string) {
    return string.split("").reverse().join("");
}

function isPalindrome(string) {
    const cleanedString = cleanString(string);
    return cleanedString === reverseString(cleanedString);
}

function updateResult(string) {
    if (input.value === "") {
        alert("Please input a value");
    } else {
        result.innerText = isPalindrome(string) ? `${input.value} is a palindrome` : `${input.value} is not a palindrome`;
        input.value = "";
    }
}

checkButton.addEventListener("click", () => updateResult(input.value));