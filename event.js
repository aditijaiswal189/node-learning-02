const EventEmitter = require("event");
const http = require("http");

// const myEmitter = new EventEmitter();

// myEmitter.on("newSale", () => {
//   console.log("There was a new sale");
// });
// myEmitter.on("newSale", () => {
//   console.log("customer name :Aditi");
// });
// myEmitter.on("newSale", () => {
//   console.log("There was a new sale");
// });
// myEmitter.on("newSale", (num) => {
//   console.log(`There was a new sale: ${num}`);
// });

// myEmitter.emit("newSale", 9);

class Sales extends EventEmitter {
  constructor() {
    super();
  }
}

const server = http.createServer();
server.on("request", (req, res) => {
  console.log("Request received!");
  res.end("Request received");
});
server.on("request", (req, res) => {
  console.log("Request received!2");
});
server.on("close", () => {
  console.log("Server closed");
});
setTimeout(() => {
  server.close();
}, 5000);
server.listen(8000, "127.0.0.1", () => {
  console.log("Waiting for requests...");
});
