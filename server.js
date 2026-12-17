const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());

// Frontend connection
app.use(express.static(path.join(__dirname, "../frontend")));

// Test API
app.get("/api", (req, res) => {
    res.json({
        message: "SMARTCART Backend Connected Successfully!"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`SMARTCART running at http://localhost:${PORT}`);
});