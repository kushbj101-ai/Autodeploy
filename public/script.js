
const $ = (id) => document.getElementById(id);

let successCount = 0;
let failureCount = 0;
let latencyHistory = [];
let serverUptime = null;
let uptimeReceivedAt = 0;
let connected = false;
let loading = false;

function formatUptime(seconds) {
    seconds = Math.max(0, Math.floor(seconds));

    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    return `${days ? days + "d " : ""}${hours}h ${minutes}m ${secs}s`;
}

function addLog(message, success = true) {
    const logs = $("logs");

    if (!logs.querySelector(".log-entry")) {
        logs.replaceChildren();
    }

    const entry = document.createElement("div");
    entry.className = "log-entry";

    const icon = document.createElement("span");
    icon.className = success ? "log-success" : "log-error";
    icon.textContent = success ? "●" : "✕";

    const text = document.createElement("span");
    text.textContent = message;

    const time = document.createElement("time");
    time.textContent = new Date().toLocaleTimeString();

    entry.append(icon, text, time);
    logs.prepend(entry);

    while (logs.children.length > 15) {
        logs.lastElementChild.remove();
    }
}

function updateHealth() {
    const total = successCount + failureCount;

    const percentage = total
        ? Math.round((successCount / total) * 100)
        : 0;

    $("healthPercent").textContent = `${percentage}%`;
    $("successCount").textContent = successCount;
    $("failureCount").textContent = failureCount;

    $("healthRing").style.background =
        `conic-gradient(
            #34d399 ${percentage}%,
            #263247 ${percentage}%
        )`;
}

function drawChart() {
    const canvas = $("latencyChart");
    const ctx = canvas.getContext("2d");

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;

    if (!width || !height) return;

    const dpr = window.devicePixelRatio || 1;

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    ctx.scale(dpr, dpr);

    const padding = 42;
    const bottom = height - 20;
    const chartHeight = height - 35;
    const chartWidth = width - padding - 12;

    const max = Math.max(100, ...latencyHistory) * 1.2;

    ctx.font = "10px Segoe UI";
    ctx.lineWidth = 1;

    for (let i = 0; i <= 4; i++) {
        const y = bottom - (chartHeight * i / 4);

        ctx.strokeStyle = "#263247";
        ctx.setLineDash([4, 4]);

        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(width - 10, y);
        ctx.stroke();

        ctx.fillStyle = "#8493ab";
        ctx.fillText(`${Math.round(max * i / 4)}ms`, 0, y + 3);
    }

    ctx.setLineDash([]);

    if (!latencyHistory.length) {
        ctx.fillStyle = "#8493ab";
        ctx.fillText("Waiting for data...", padding + 15, height / 2);
        return;
    }

    const points = latencyHistory.map((value, index) => ({
        x: padding + (
            index / Math.max(latencyHistory.length - 1, 1)
        ) * chartWidth,
        y: bottom - (value / max) * chartHeight
    }));

    const gradient = ctx.createLinearGradient(0, 0, 0, height);

    gradient.addColorStop(0, "rgba(129,140,248,0.35)");
    gradient.addColorStop(1, "rgba(129,140,248,0)");

    ctx.beginPath();
    ctx.moveTo(points[0].x, bottom);

    points.forEach(point => ctx.lineTo(point.x, point.y));

    ctx.lineTo(points[points.length - 1].x, bottom);
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();

    ctx.beginPath();

    points.forEach((point, index) => {
        if (index === 0) {
            ctx.moveTo(point.x, point.y);
        } else {
            ctx.lineTo(point.x, point.y);
        }
    });

    ctx.strokeStyle = "#818cf8";
    ctx.lineWidth = 2.5;
    ctx.lineJoin = "round";
    ctx.stroke();

    points.forEach(point => {
        ctx.beginPath();
        ctx.arc(point.x, point.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = "#a5b4fc";
        ctx.fill();
    });
}

async function fetchStatus() {
    if (loading) return;

    loading = true;
    $("refreshBtn").disabled = true;
    $("refreshBtn").textContent = "Refreshing...";

    const start = performance.now();
    const controller = new AbortController();

    const timeout = setTimeout(() => controller.abort(), 30000);

    try {
        const response = await fetch("/api/status", {
            cache: "no-store",
            signal: controller.signal
        });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();
        const latency = Math.round(performance.now() - start);

        $("status").textContent = data.status ?? "Unknown";
        $("version").textContent = data.version ?? "--";
        $("environment").textContent = data.environment ?? "--";
        $("platform").textContent = data.platform ?? "--";
        $("build").textContent = data.build ?? "--";

        connected = true;

        serverUptime = Number(data.uptime);

        if (!Number.isFinite(serverUptime)) {
            serverUptime = null;
        }

        uptimeReceivedAt = performance.now();

        $("uptime").textContent = serverUptime === null
            ? "--"
            : formatUptime(serverUptime);

        $("status").style.color = "#34d399";
        $("heroStatus").textContent = "Application is responding";
        $("connection").textContent = "LIVE CONNECTION";
        $("connection").style.color = "#34d399";
        $("statusDot").classList.remove("offline");

        $("lastUpdated").textContent =
            `Last updated: ${new Date().toLocaleTimeString()}`;

        $("latency").textContent = latency;

        latencyHistory.push(latency);

        if (latencyHistory.length > 20) {
            latencyHistory.shift();
        }

        successCount++;

        addLog(`API request successful — ${latency} ms`);

    } catch (error) {
        connected = false;
        failureCount++;

        $("status").textContent = "Unreachable";
        $("status").style.color = "#fb7185";

        ["version", "environment", "uptime", "platform", "build"]
            .forEach(id => $(id).textContent = "--");

        $("latency").textContent = "--";

        $("heroStatus").textContent = "Application unavailable";
        $("connection").textContent = "CONNECTION LOST";
        $("connection").style.color = "#fb7185";
        $("statusDot").classList.add("offline");

        $("lastUpdated").textContent =
            `Last attempt: ${new Date().toLocaleTimeString()}`;

        addLog("API request failed — retrying automatically", false);

        console.error(error);

    } finally {
        clearTimeout(timeout);

        updateHealth();
        drawChart();

        loading = false;
        $("refreshBtn").disabled = false;
        $("refreshBtn").textContent = "↻ Refresh";
    }
}

$("refreshBtn").addEventListener("click", fetchStatus);

$("clearLogs").addEventListener("click", () => {
    $("logs").replaceChildren();

    const message = document.createElement("p");
    message.className = "muted";
    message.textContent = "Activity logs cleared.";

    $("logs").appendChild(message);
});

document.querySelectorAll(".sidebar nav a[href^='#']")
    .forEach(link => {
        link.addEventListener("click", () => {
            document.querySelectorAll(".sidebar nav a")
                .forEach(item => item.classList.remove("active"));

            link.classList.add("active");
        });
    });

window.addEventListener("resize", drawChart);

setInterval(() => {
    if (connected && serverUptime !== null) {
        const elapsed =
            (performance.now() - uptimeReceivedAt) / 1000;

        $("uptime").textContent =
            formatUptime(serverUptime + elapsed);
    }
}, 1000);

fetchStatus();

setInterval(fetchStatus, 5000);
