
const message = document.getElementById("message");


const box = document.getElementById("box");


const typingBox = document.getElementById("typingBox");
const liveText = document.getElementById("liveText");



function changeText() {
    message.textContent = "You clicked the button!";
    message.style.color = "green"; 
}



function showAlert() {
    alert("Hello!");
}


function hoverBox() {
    box.style.backgroundColor = "cyan";
}


function resetBox() {
    box.style.backgroundColor = "rgb(62, 178, 207)";
}


typingBox.addEventListener("input", function () {
    liveText.textContent = "You are typing: " + typingBox.value;
});