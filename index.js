const http = require("http");
const app = require("./src/config/express.config")

// Req-Res cycle => build express app
const httpServer = http.createServer(app);

// TODO: Load env
// 0-2^16 - 1, 1024 reserved
const PORT = 9005
const HOST = "localhost"    // FQDN, IP localhost => 127.0.0.1, ::1

httpServer.listen(PORT, HOST, (err) => {
  if (!err) {
    console.log("Server is running on PORT: ", PORT)
    console.log("Press CTRL+C to discontinue server...")
  }
});