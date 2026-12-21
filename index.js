
const express = require("express");
const os = require("os");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, "public")));

app.get("/api/status", (req, res) => {
    res.json({
        status: "Running",
        version: process.env.APP_VERSION || "1.0.0",
        environment: process.env.NODE_ENV || "Development",
        uptime: Math.floor(process.uptime()),
        platform: os.platform(),
        build: process.env.BUILD_NUMBER || "Local",
        timestamp: new Date().toISOString()
    });
});

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "healthy"
    });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
