const express = require("express");
const helmet = require("helmet");
const http = require("http");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Don't announce "X-Powered-By: Express" to every visitor.
app.disable("x-powered-by");

// Security headers. Helmet's defaults include a Content Security Policy that
// only allows scripts, fonts and images from this site itself, and blocks
// other sites from showing this one inside a frame (clickjacking).
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        // Nobody may put this site in a frame, not even this site itself.
        "frame-ancestors": ["'none'"],
        // Helmet adds "upgrade-insecure-requests" by default, which makes the
        // browser load every file over HTTPS. Turned off so the site still
        // works when served over plain HTTP (e.g. testing on your network).
        "upgrade-insecure-requests": null,
      },
    },
    // Same idea as frame-ancestors, for older browsers.
    xFrameOptions: { action: "deny" },
  })
);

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
