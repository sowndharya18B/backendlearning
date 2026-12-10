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