<<<<<<< HEAD:core-modules/os.js
const os=require('os');
console.log("OS platform:", os.platform());//identify the operating system
console.log("OS Architecture:", os.arch());//=>denotes processor
console.log("Total memory", Math.round(os.totalmem()));
console.log("Total memory",Math.round(os.totalmem()/1024**3));//=>GB
console.log("Free memory",Math.round(os.freemem()/1024**3));//=>GB
console.log("home directory",os.homedir())//home folder location of computer
console.log("CPU cores:",os.cpus().length);//count logical cpu cores
console.log("OS Uptime:",os.uptime());//after starting the computer how many seconds it runs 

//processor complete cpu chip , brain of the computer
//cpu core , cpu oda processing unit                                                                                                                                                                                                                                                                                                                                                    individual worker in the processor
=======
const os=require('os');
console.log("OS platform:", os.platform());
console.log("OS Architecture:", os.arch());//=>denotes processor
console.log("Total memory",Math.round(os.totalmem()/1024**3));//=>GB
console.log("Free memory",Math.round(os.freemem()/1024**3));//=>GB
console.log("home directory",os.homedir())//home folder location of computer
console.log("CPU cores:",os.cpus().length);//count logical cpu cores
console.log("OS Uptime:",os.uptime());//after starting the computer how many seconds it runs 

//processor complete cpu chip , brain of the computer
//cpu core , cpu oda processing unit,act as a                                                                                                                                                                                                                                                                                                                                                        individual worker in the processor
>>>>>>> 8e9ad0389fae773233ccf9d644e765134228ea4a:node.js/core-modules/os.js
