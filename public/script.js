
const STORAGE_KEY = "autodeploy-console-v2";

let session = {
    success: 0,
    failed: 0,
    samples: [],
    logs: []
};

try {
    const saved = JSON.parse(
        sessionStorage.getItem(STORAGE_KEY)
    );

    if (
        saved &&
        Array.isArray(saved.samples) &&
        Array.isArray(saved.logs) &&
        Number.isFinite(saved.success) &&
        Number.isFinite(saved.failed)
    ) {
        session = saved;
    }
} catch (error) {
    console.warn("Session storage unavailable.");
}

let connected = false;
let loading = false;
let serverUptime = null;
let uptimeReceivedAt = 0;

function get(id) {
    return document.getElementById(id);
}

function setField(name, value) {
    document
        .querySelectorAll(`[data-field="${name}"]`)
        .forEach(element => {
            element.textContent = value;
        });
}

function setText(selector, value) {
    document.querySelectorAll(selector).forEach(element => {
        element.textContent = value;
    });
}

function saveSession() {
    try {
        sessionStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(session)
        );
    } catch (error) {
        console.warn("Unable to save monitoring history.");
    }
}

/* =========================
   UPTIME FORMATTER
========================= */

function formatUptime(seconds) {

    seconds = Math.max(0, Math.floor(seconds));

    const days = Math.floor(seconds / 86400);

    const hours = Math.floor(
        (seconds % 86400) / 3600
    );

    const minutes = Math.floor(
        (seconds % 3600) / 60
    );

    const secs = seconds % 60;

    return `${days ? days + "d " : ""}${hours}h ${minutes}m ${secs}s`;
}

/* =========================
   CONNECTION STATUS
========================= */

function updateConnection(isOnline) {

    connected = isOnline;

    setText(
        "[data-connection]",
        isOnline ? "Connected" : "Unreachable"
    );

    setText(
        "[data-hero]",
        isOnline
            ? "Application is responding"
            : "Application unavailable"
    );

    document.querySelectorAll("[data-dot]")
        .forEach(dot => {

            dot.classList.toggle("online", isOnline);

            dot.classList.toggle("offline", !isOnline);

        });

    document
        .querySelectorAll('[data-field="status"]')
        .forEach(element => {

            element.classList.toggle(
                "offline",
                !isOnline
            );

        });

}

/* =========================
   HEALTH STATISTICS
========================= */

function updateHealth() {

    const total =
        session.success + session.failed;

    const percentage = total
        ? Math.round((session.success / total) * 100)
        : 0;

    setField(
        "rate",
        total ? percentage + "%" : "—"
    );

    setField("success", session.success);
    setField("failed", session.failed);
    setField("events", session.logs.length);

    document.querySelectorAll("[data-ring]")
        .forEach(ring => {

            ring.style.background = total
                ? `conic-gradient(
                    #7ce5d4 ${percentage}%,
                    #ff899d ${percentage}% 100%
                )`
                : "#29374d";

        });

    const values = session.samples.map(
        sample => sample.ms
    ).filter(Number.isFinite);

    if (values.length > 0) {

        const minimum = Math.min(...values);
        const maximum = Math.max(...values);

        const average = Math.round(
            values.reduce((a, b) => a + b, 0)
            / values.length
        );

        setField("min", minimum + " ms");
        setField("max", maximum + " ms");
        setField("avg", average + " ms");

    }

    setField("samples", values.length);

}

/* =========================
   ACTIVITY LOGS
========================= */

function addLog(type, message, latency = null) {

    session.logs.unshift({
        at: Date.now(),
        type: type,
        message: message,
        ms: latency
    });

    session.logs = session.logs.slice(0, 100);

    saveSession();

    renderLogs();

}

function renderLogs() {

    const logs = get("logs");

    if (!logs) return;

    logs.replaceChildren();

    const filter = get("logFilter")?.value || "all";

    const filteredLogs = session.logs.filter(log =>
        filter === "all" || log.type === filter
    );

    filteredLogs.forEach(log => {

        const row = document.createElement("tr");

        const time = document.createElement("td");

        time.textContent =
            new Date(log.at).toLocaleTimeString();

        const result = document.createElement("td");

        const badge = document.createElement("span");

        badge.className =
            log.type === "ok"
                ? "event-label"
                : "event-label error";

        badge.textContent =
            log.type === "ok" ? "Success" : "Failed";

        result.appendChild(badge);

        const message = document.createElement("td");

        message.textContent = log.message;

        const latency = document.createElement("td");

        latency.textContent =
            log.ms === null ? "—" : log.ms + " ms";

        row.append(time, result, message, latency);

        logs.appendChild(row);

    });

    const emptyLogs = get("emptyLogs");

    if (emptyLogs) {

        emptyLogs.hidden = filteredLogs.length > 0;

        emptyLogs.textContent = session.logs.length
            ? "No matching requests."
            : "No activity recorded yet.";

    }

    if (get("exportLogs")) {

        get("exportLogs").disabled =
            session.logs.length === 0;

    }

}

/* =========================
   RESPONSE TIME CHART
========================= */

function drawChart() {

    document.querySelectorAll("[data-chart]")
        .forEach(canvas => {

            const ctx = canvas.getContext("2d");

            const width = canvas.clientWidth;

            const height = canvas.clientHeight;

            if (!width || !height) return;

            const dpr = window.devicePixelRatio || 1;

            canvas.width = width * dpr;

            canvas.height = height * dpr;

            ctx.scale(dpr, dpr);

            const history = session.samples.map(
                item => item.ms
            );

            const left = 48;

            const right = width - 12;

            const top = 15;

            const bottom = height - 25;

            const max = Math.max(
                100,
                ...history
            ) * 1.2;

            ctx.font = "11px Segoe UI";

            ctx.lineWidth = 1;

            // Chart grid

            for (let i = 0; i <= 4; i++) {

                const y =
                    bottom - (bottom - top) * i / 4;

                ctx.strokeStyle = "#28384e";

                ctx.setLineDash([4, 4]);

                ctx.beginPath();

                ctx.moveTo(left, y);

                ctx.lineTo(right, y);

                ctx.stroke();

                ctx.fillStyle = "#9baec6";

                ctx.fillText(
                    Math.round(max * i / 4),
                    3,
                    y + 3
                );

            }

            ctx.setLineDash([]);

            if (!history.length) {

                ctx.fillStyle = "#9baec6";

                ctx.fillText(
                    "Waiting for measured data...",
                    left,
                    height / 2
                );

                return;

            }

            const points = history.map((value, index) => ({

                x: left +
                    (index / Math.max(history.length - 1, 1))
                    * (right - left),

                y: bottom -
                    (value / max) * (bottom - top)

            }));

            // Chart gradient

            const gradient = ctx.createLinearGradient(
                0, top, 0, bottom
            );

            gradient.addColorStop(
                0,
                "rgba(124,229,212,0.30)"
            );

            gradient.addColorStop(
                1,
                "rgba(124,229,212,0)"
            );

            ctx.beginPath();

            ctx.moveTo(points[0].x, bottom);

            points.forEach(point => {
                ctx.lineTo(point.x, point.y);
            });

            ctx.lineTo(
                points[points.length - 1].x,
                bottom
            );

            ctx.closePath();

            ctx.fillStyle = gradient;

            ctx.fill();

            // Chart line

            ctx.beginPath();

            points.forEach((point, index) => {

                if (index === 0) {
                    ctx.moveTo(point.x, point.y);
                } else {
                    ctx.lineTo(point.x, point.y);
                }

            });

            ctx.strokeStyle = "#7ce5d4";

            ctx.lineWidth = 2.5;

            ctx.lineJoin = "round";

            ctx.stroke();

            points.forEach(point => {

                ctx.beginPath();

                ctx.arc(
                    point.x,
                    point.y,
                    3,
                    0,
                    Math.PI * 2
                );

                ctx.fillStyle = "#a9f1df";

                ctx.fill();

            });

        });

    setText(
        "[data-chart-caption]",
        session.samples.length
            ? `${session.samples.length} measured samples · Successful requests only`
            : "Waiting for measured data..."
    );

}

/* =========================
   FETCH LIVE API DATA
========================= */

async function fetchStatus() {

    if (loading) return;

    loading = true;

    const refreshButton = get("refreshBtn");

    if (refreshButton) {

        refreshButton.disabled = true;

        refreshButton.textContent = "Refreshing...";

    }

    const start = performance.now();

    const controller = new AbortController();

    const timeout = setTimeout(() => {
        controller.abort();
    }, 30000);

    try {

        const response = await fetch("/api/status", {

            cache: "no-store",

            signal: controller.signal

        });

        if (!response.ok) {

            throw new Error(
                `HTTP error: ${response.status}`
            );

        }

        const data = await response.json();

        if (!data || typeof data.status !== "string") {
            throw new Error("Invalid API response");
        }

        const latency = Math.round(
            performance.now() - start
        );

        // Display API data

        setField("status", data.status ?? "Unknown");

        setField("version", data.version ?? "—");

        setField(
            "environment",
            data.environment ?? "—"
        );

        setField("platform", data.platform ?? "—");

        setField("build", data.build ?? "—");

        setField("latency", latency);

        setField("latencyMs", latency + " ms");

        serverUptime =
            typeof data.uptime === "number" &&
            Number.isFinite(data.uptime)
                ? data.uptime
                : null;

        uptimeReceivedAt = performance.now();

        setField(
            "uptime",
            serverUptime !== null
                ? formatUptime(serverUptime)
                : "—"
        );

        updateConnection(true);

        session.success++;

        session.samples.push({
            at: Date.now(),
            ms: latency
        });

        session.samples =
            session.samples.slice(-40);

        addLog(
            "ok",
            "API request successful",
            latency
        );

    } catch (error) {

        updateConnection(false);

        serverUptime = null;

        session.failed++;

        setField("status", "Unreachable");

        [
            "version",
            "environment",
            "platform",
            "build",
            "uptime",
            "latency",
            "latencyMs"
        ].forEach(field => setField(field, "—"));

        addLog(
            "error",
            "API request failed: " + error.message
        );

        console.error(error);

    } finally {

        clearTimeout(timeout);

        setText(
            "[data-updated]",
            "Last check: " +
            new Date().toLocaleTimeString()
        );

        saveSession();

        updateHealth();

        drawChart();

        loading = false;

        if (refreshButton) {

            refreshButton.disabled = false;

            refreshButton.textContent = "↻ Refresh";

        }

    }

}

/* =========================
   USER CONTROLS
========================= */

get("refreshBtn")?.addEventListener(
    "click",
    fetchStatus
);

get("logFilter")?.addEventListener(
    "change",
    renderLogs
);

get("clearLogs")?.addEventListener("click", () => {

    session.logs = [];

    saveSession();

    renderLogs();

    updateHealth();

});

/* CSV Export */

get("exportLogs")?.addEventListener("click", () => {

    const escapeCSV = value =>
        '"' + String(value ?? "")
            .replace(/"/g, '""') + '"';

    const rows = session.logs.map(log => [

        new Date(log.at).toISOString(),
        log.type,
        log.message,
        log.ms

    ].map(escapeCSV).join(","));

    const csv = [
        "Time,Result,Event,Latency",
        ...rows
    ].join("\n");

    const blob = new Blob(
        [csv],
        { type: "text/csv" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = "autodeploy-activity.csv";

    link.click();

    setTimeout(() => {
        URL.revokeObjectURL(url);
    }, 1000);

});

/* =========================
   AUTOMATIC REFRESH
========================= */

window.addEventListener("resize", drawChart);

setInterval(() => {

    if (connected && serverUptime !== null) {

        const elapsed =
            (performance.now() - uptimeReceivedAt) / 1000;

        setField(
            "uptime",
            formatUptime(serverUptime + elapsed)
        );

    }

}, 1000);

updateHealth();

renderLogs();

drawChart();

fetchStatus();

setInterval(fetchStatus, 5000);
