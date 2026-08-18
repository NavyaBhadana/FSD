// create your own server using http module 
import http from a "http";
const server=http.createServer((req,res)=>{
    res.writeHead(200,{"content-type":"text/plain"});
    res.write("<h1>this is my own server")
])
server.listen(3000,(=>{
    console.log("server is running on port 3000")})
    
})