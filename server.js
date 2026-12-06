const express = require("express");
const http = require("http");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from the "build" directory
app.use(express.static(path.join(__dirname, "build")));

// Handle React routing, return index.html for unknown routes
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "build", "index.html"));
});

// Last stop for any error (e.g. a malformed URL like /%c0%ae). Without this,
// Express's default error page shows the stack trace to visitors, revealing
// folder paths on this computer and how the server is built. Visitors get a
// short plain message; the details only go to this server's console.
// (Express recognizes an error handler by its 4 parameters, so keep "next".)
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  const status = err.status || err.statusCode || 500;
  if (status >= 500) {
    console.error(err);
  }
  // Standard short text for the status, e.g. "Bad Request" or "Not Found".
  res.status(status).type("text/plain").send(http.STATUS_CODES[status] || "Error");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
