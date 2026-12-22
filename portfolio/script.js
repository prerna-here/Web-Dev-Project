function showGreeting() {
    const msgElement = document.getElementById("greetingMsg");
    const hour = new Date().getHours();
    let timeGreeting = "Hello";

    if (hour < 12) {
        timeGreeting = "Good morning";
    } else if (hour < 17) {
        timeGreeting = "Good afternoon";
    } else {
        timeGreeting = "Good evening";
    }

    msgElement.textContent = timeGreeting + "! Thanks for visiting my portfolio.";
}