let form = document.getElementById("signupForm");
let username = document.getElementById("username");
let message = document.getElementById("message");
let submitBtn = document.getElementById("submitBtn");

username.addEventListener("keyup", function () {
    var value = username.value;
    var onlyLettersAndNumbers = /^[a-zA-Z0-9]+$/;

    // remove the old color before adding the new one
    message.classList.remove("msg-error", "msg-success");
    submitBtn.disabled = true;

    if (value.length < 5) {
        message.innerHTML = "Username must be at least 5 characters.";
        message.classList.add("msg-error");
    } else if (!onlyLettersAndNumbers.test(value)) {
        message.innerHTML = "Username can only contain letters and numbers.";
        message.classList.add("msg-error");
    } else {
        message.innerHTML = "Username is valid!";
        message.classList.add("msg-success");
        submitBtn.disabled = false;
    }
});


form.addEventListener("submit", function (event) {
    event.preventDefault();
});
