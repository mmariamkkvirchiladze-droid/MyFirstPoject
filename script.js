const welcome = document.getElementById("welcome");
const nameForm = document.getElementById("nameForm");
const startButton = document.getElementById("startButton");

const visitorName = document.getElementById("visitorName");
const sendButton = document.getElementById("sendButton");
const greeting = document.getElementById("greeting");
const errorMessage = document.getElementById("errorMessage");

const finalScreen = document.getElementById("finalScreen");
const restartButton = document.getElementById("restartButton");

// პირველი ღილაკი
startButton.addEventListener("click", function() {
    welcome.style.display = "none";
    nameForm.style.display = "block";
});

// სახელის გაგზავნა
sendButton.addEventListener("click", function() {
    const name = visitorName.value.trim();

    const namePattern = /^[ა-ჰa-zA-Z]+$/;

  if (!namePattern.test(name)) {
    errorMessage.textContent = "გთხოვ, შეიყვანე სწორი სახელი!";
    errorMessage.style.color = "red";
    return;
}

errorMessage.textContent = "";

    greeting.textContent = "გამარჯობა, " + name + "! წარმატებებს გისურვებ ❤️";
    greeting.style.color = "white";

    nameForm.style.display = "none";
    finalScreen.style.display = "block";
});

// საწყის გვერდზე დაბრუნება
restartButton.addEventListener("click", function() {
    finalScreen.style.display = "none";
    welcome.style.display = "block";

    visitorName.value = "";
    greeting.textContent = "";
});