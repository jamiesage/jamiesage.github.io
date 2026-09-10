
// this function waits for the document to be parsed and the DOM to be fully loaded before running
document.addEventListener("DOMContentLoaded", function () {
    // await new Promise(r => setTimeout(r, 2000));
    const today = new Date()
    const todayName = today.toLocaleDateString(locale, { weekday: 'long' });
    document.getElementById("heading-greeting").textContent = "Welcome to my site, this fine " + todayName
})