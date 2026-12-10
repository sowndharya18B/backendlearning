const fs=require("fs");
//file runs one by one line and waits for the previous line to complete before executing the next line. This is called synchronous execution.
// fs.writeFileSync("asyncTest.txt","hello world");
// console.log("File written successfully.");
// console.log("Reading asynchronously from asyncTest.txt");

//synchronous execution is not good for performance. So we use asynchronous execution. 
// In asynchronous execution, the next line of code will be executed without waiting for the previous line to complete.
// This is called asynchronous execution.
fs.writeFile("asyncTest.txt","hello world",(err)=>{
  if(err) throw err;
  console.log("File written successfully.");
  //readfile asynchronous
  fs.readFile("asyncTest.txt","utf-8",(err,data)=>{
    if(err) throw err;
    console.log("Read asynchronously from asyncTest.txt", data);
  });

});
console.log("Reading asynchronously from asyncTest.txt");

