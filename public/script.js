
async function fetchStatus() {
    try {
        const response = await fetch("/api/status");

        if (!response.ok) {
            throw new Error("Server unavailable");
        }

        const data = await response.json();

        document.getElementById("status").textContent = data.status;
        document.getElementById("version").textContent = data.version;
        document.getElementById("environment").textContent = data.environment;
        document.getElementById("uptime").textContent = data.uptime + " sec";
        document.getElementById("platform").textContent = data.platform;
        document.getElementById("build").textContent = data.build;

    } catch (error) {
        document.getElementById("status").textContent = "Offline";
        console.error(error);
    }
}

fetchStatus();

setInterval(fetchStatus, 5000);
