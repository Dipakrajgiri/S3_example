function changeText() {
    const messageElement = document.getElementById("message");

    messageElement.innerText = "🎉 You clicked the button! JS is working perfectly.";

    console.log("Button clicked - DOM updated successfully");
}