<<<<<<< HEAD
//node -v => to see the version of node.js
//npm -v => node packager download along with node.js
            //which contains readymade packages
const http=require('http')
const fs=require('fs')
//createServer return a new instance of server .()

const server = http.createServer((req,res)=>{//now we create response and request object
    //console.log(req.url);//this will print the url of the request made by the client
    if(req.url=='/' ){// && req.method == "GET"
       res.writeHead(200,{"content-type":'text/plain'});
       res.end('Home page');//this will send the response to the client      
    }
    else if(req.url=="/about"){
        res.writeHead(200,{"content-type":"text/plain"});
        // show the status code and content type in the header of the response
        res.end('About Page');
    }else if(req.url=="/file"){
        const readStream = fs.createReadStream("./sample.mp4")// createReadStream Reads video in small chunks
        res.writeHead(200,{"content-type":"video/mp4"});
        readStream.pipe(res);//Sends chunks to the client
    }
    else{
        res.writeHead(404,{"content-type":'text/plain'});
        res.end('404 Page Not Found');//this will send the response to the client
    }
    
});
// A port is a communication endpoint that allows different applications
//       or services to send and receive data on a computer.
server.listen(5000,()=>{//this one start the server and listen for incoming requests on port 5000
    console.log("Server listening http://localhost:5000")
});
//cd .. used to go back to the previous directory


//server routing :  browser sending request to server 
                    //server routing =>server request devlivered to the correct desitination
=======
//node -v => to see the version of node.js
//npm -v => node packager download along with node.js
            //which contains readymade packages
const http=require('http')
const fs=require('fs')
//createServer return a new instance of server .()

const server = http.createServer((req,res)=>{//now we create response and request object
    //console.log(req.url);//this will print the url of the request made by the client
    if(req.url=='/' ){// && req.method == "GET"
       res.writeHead(200,{"content-type":'text/plain'});
       res.end('Home page');//this will send the response to the client      
    }
    else if(req.url=="/about"){
        res.writeHead(200,{"content-type":"text/plain"});
        // show the status code and content type in the header of the response
        res.end('About Page');
    }else if(req.url=="/file"){
        const readStream = fs.createReadStream("./sample.mp4")// createReadStream Reads video in small chunks
        res.writeHead(200,{"content-type":"video/mp4"});
        readStream.pipe(res);//Sends chunks to the client
    }
    else{
        res.writeHead(404,{"content-type":'text/plain'});
        res.end('404 Page Not Found');//this will send the response to the client
    }
    
});
// A port is a communication endpoint that allows different applications
//       or services to send and receive data on a computer.
server.listen(5000,()=>{//this one start the server and listen for incoming requests on port 5000
    console.log("Server listening http://localhost:5000")
});
//cd .. used to go back to the previous directory


//server routing :  browser sending request to server 
                    //server routing =>server request devlivered to the correct desitination
>>>>>>> c4c977a73b1d7b5027753875623ceb09636c75df
