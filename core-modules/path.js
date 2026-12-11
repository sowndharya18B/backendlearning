<<<<<<< HEAD:core-modules/path.js
const path=require("path");
const filePath="C:/Users/Sowndharya Boopathi/Desktop/node.js/intro/core-modules/asyncfs.js";
//we need only the file name from the path.
const fileName=path.basename(filePath);
//basename() return the file name from the path 
console.log("File name:", fileName);
//we need only the directory name from the path.
const dirName=path.dirname(filePath);   
console.log("Directory name:", dirName);
//we need only the extension name from the path.
const extName=path.extname(filePath);
console.log("Extension name:", extName);


//i need path of the file test.txt
console.log(__dirname);//shows the path directory
console.log('JoinedPath',__dirname+("/test.txt"));
=======
const path=require("path");
const filePath="C:/Users/Sowndharya Boopathi/Desktop/node.js/intro/core-modules/asyncfs.js";
//we need only the file name from the path.
const fileName=path.basename(filePath);
//basename() return the file name from the path 
console.log("File name:", fileName);
//we need only the directory name from the path.
const dirName=path.dirname(filePath);   
console.log("Directory name:", dirName);
//we need only the extension name from the path.
const extName=path.extname(filePath);
console.log("Extension name:", extName);


//i need path of the file test.txt
console.log(__dirname);
console.log('JoinedPath',__dirname+("/test.txt"));
>>>>>>> 8e9ad0389fae773233ccf9d644e765134228ea4a:node.js/core-modules/path.js
