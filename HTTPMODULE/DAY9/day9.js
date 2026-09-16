//

import http from "http";
const server = http.createServer(function (req, res) {
    res.writeHead(200, () => {
        console.log("connnection established successfully");
    });
    if (req.url === "/") {

        res.end("<h1>this is the home page</h1>");
    } else if (req.url === "/about") {
        res.end("<h1> this is about page </h1>");

    } else if (req.url === "/contact") {
        res.end("<h1>this is contact page</h1>");
    }
});
    

server.listen(3001,()=>{
    console.log("server is running on http://localhost:3001 ")
})
