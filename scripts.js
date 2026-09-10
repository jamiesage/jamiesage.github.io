
// this function waits for the document to be parsed and the DOM to be fully loaded before running
document.addEventListener("DOMContentLoaded", function () {
    setTimeout(() => {
        const today = new Date()
        const todayName = today.toLocaleDateString(undefined, { weekday: 'long' });
        const greetingHeading = document.getElementById("heading-greeting");
        greetingHeading && (greetingHeading.textContent = `Welcome to my site, this fine ${todayName}`);
    }, 2000);
});