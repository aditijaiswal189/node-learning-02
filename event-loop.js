const fs = require("fs");
const crypto = require("crypto");

// console.log('Start of the event loop example');
const start = Date.now();
process.env.UV_THREADPOOL_SIZE = 3;
setTimeout(() => {
  console.log("This is a timeout callback, timer1 finished");
}, 0);

setImmediate(() => {
  console.log("This is an immediate 1 callback");
});

fs.readFile("test-file.txt", () => {
  console.log("i/o finished");
  console.log("---------------");

  setTimeout(() => {
    console.log("This is a timeout callback, timer2 finished");
  }, 0);
  setTimeout(() => {
    console.log("This is a timeout callback, timer3 finished");
  }, 3000);

  setImmediate(() => {
    console.log("This is an immediate 2 callback");
  });
  process.nextTick(() => {
    console.log("This is a nextTick callback");
  });

  crypto.pbkdf2Sync("password", "salt", 100000, 1024, "sha512");
  console.log(Date.now() - start, "Password encrypted11");

  crypto.pbkdf2Sync("password", "salt", 100000, 1024, "sha512");
  console.log(Date.now() - start, "Password encrypted2");

  crypto.pbkdf2("password", "salt", 100000, 1024, "sha512", () => {
    console.log(Date.now() - start, "Password encrypted3");
  });
  crypto.pbkdf2("password", "salt", 100000, 1024, "sha512", () => {
    console.log(Date.now() - start, "Password encrypted4");
  });
});

console.log("hello from top level code ");
