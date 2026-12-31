/* eslint-disable @typescript-eslint/no-require-imports */
const { createServer } = require("http");
const next = require("next");

// Default to production unless explicitly started in development mode (safe for IIS / iisnode)
const dev = process.env.NODE_ENV === "development";
if (!dev) {
  process.env.NODE_ENV = "production";
}

// iisnode sets process.env.PORT to a Windows named pipe (e.g. \\.\pipe\...),
// whereas local / standard Node hosting uses a numeric port (e.g. 3000).
const rawPort = process.env.PORT || "3000";
const isNamedPipe = Number.isNaN(Number(rawPort));
const listenTarget = isNamedPipe ? rawPort : Number(rawPort);

const app = next({
  dev,
  dir: __dirname,
  ...(isNamedPipe ? {} : { port: listenTarget }),
});

const handle = app.getRequestHandler();

app
  .prepare()
  .then(() => {
    const server = createServer(async (req, res) => {
      try {
        await handle(req, res);
      } catch (err) {
        console.error("Error handling request:", req.url, err);
        if (!res.headersSent) {
          res.statusCode = 500;
          res.end("Internal Server Error");
        }
      }
    });

    server.on("error", (err) => {
      console.error("HTTP server error:", err);
      process.exit(1);
    });

    server.listen(listenTarget, () => {
      console.log(
        `> Ready on ${isNamedPipe ? listenTarget : `http://localhost:${listenTarget}`} (${dev ? "development" : "production"})`,
      );
    });
  })
  .catch((err) => {
    console.error("Failed to prepare Next.js app:", err);
    process.exit(1);
  });
