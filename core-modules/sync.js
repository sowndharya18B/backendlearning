const fs =require("fs");
//writ file (synchronous) => completing one  code and moved to next code
//fs.writeFileSync("test.txt","hello world");
//console.log("File written successfully.");

const data = fs.readFileSync("test.txt");//=> give binary data
console.log(data);
//const data=fs.readFileSync("test.txt","utf-8");//=> give string data
console.log("Read synchronously from test.txt", data);