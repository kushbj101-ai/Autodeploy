
const express = require("express");
const os = require("os");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Identify deployed Git commit
const GIT_COMMIT =
    process.env.RENDER_GIT_COMMIT ||
    process.env.GIT_COMMIT ||
    "Local";

app.use(express.static(path.join(__dirname, "public")));

// Application status API
app.get("/api/status", (req, res) => {
    res.set("Cache-Control", "no-store");

    res.json({
        status: "Running",
        version: process.env.APP_VERSION || "1.0.0",
        environment: process.env.NODE_ENV || "Development",
        uptime: Math.floor(process.uptime()),
        platform: os.platform(),
        build: process.env.BUILD_NUMBER || "Local",
        commit: GIT_COMMIT,
        timestamp: new Date().toISOString()
    });
});

// Health check API
app.get("/health", (req, res) => {
    res.set("Cache-Control", "no-store");

    res.status(200).json({
        status: "healthy",
        commit: GIT_COMMIT
    });
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Git Commit: ${GIT_COMMIT}`);
});
