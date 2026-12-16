const checkStatusButton = document.getElementById("check-status");
const statusMessage = document.getElementById("status-message");

checkStatusButton.addEventListener("click", async () => {
    statusMessage.textContent = "Checking server status...";

    try {
        const response = await fetch("http://127.0.0.1:8000/health");

        if (!response.ok) {
            throw new Error("Server request failed");
        }

        const data = await response.json();

        statusMessage.textContent = `${data.status.toUpperCase()}: ${data.message}`;
    } catch (error) {
        statusMessage.textContent = "ERROR: Unable to connect to the Python backend.";
    }
});