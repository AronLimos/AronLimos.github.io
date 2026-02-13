const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const errorMessage = document.getElementById("errorMessage");

const messages = [
    "Breakin my Heart now FR 💔",
    "Don't do this to me OLE!",
    "Stop edging me uh 😡",
    "ehh Purple?...Try again! 😏",
    "Please baby be my valentine!!!!"
];

noBtn.addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * messages.length);
    errorMessage.textContent = messages[randomIndex];
    errorMessage.style.display = "inline-block";  // show it
});

yesBtn.addEventListener("click", () => {
    const confirmAction = confirm("Are you sure you want to be my Valentine? 💕");

    if (confirmAction) {
        window.location.href = "success.html";
    }
});


// // Intialize
// updateTime();

// function updateTime() {

//     const d = new Date();
//     const timeElement = document.getElementById("time");
//     timeElement.innerHTML = d;

// }
// // Live time 
// setInterval(updateTime, 1000);