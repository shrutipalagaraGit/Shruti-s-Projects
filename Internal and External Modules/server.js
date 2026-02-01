const os = require("node:os");
const path = require("node:path");

const express = require("express");
const moment = require("moment");

console.log("Operating System Info:");
console.log("version: ", os.version());
console.log("Platform: ", os.platform());
console.log("Total Memory: ", os.totalmem());
console.log("Free Memory: ", os.freemem());
console.log("path.parse: ", path.parse(__filename));
console.log("Current Date and Time: ", moment().format("YYYY-MM-DD HH:mm:ss"));
