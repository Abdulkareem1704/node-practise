
import http from 'http'
import { stringify } from 'querystring'


const user = [
    {
        "id":1,
        "name":"Abdul"
    },
    {
        "id":2,
        "name":"Kareem"
    }
]

console.log("hi there")

const server = http.createServer((req,res)=>{

    console.log(req.url)


    if(req.url === "/"  && req.method === "GET"){

        res.writeHead(200,{
            "Content-Type":"application/json"
        })
        res.end(JSON.stringify(user))

    }
    else if(req.url === "/api/user" && req.method === "POST"){

        let body = '';

        // listen to the data 
        req.on('data',(chunck)=>{
            body+= JSON.stringify(chunck)

        })

        // after collecting the data
        req.on('end',()=>{
            const newuser = JSON.parse(body)
            user.push(newuser)
            res.writeHead(201,{
                'Content-Type':'application/json'
            })
            res.end(JSON,stringify(user))
        })

    }


})

server.listen(8000,()=>{
    console.log("server listenting to the port")
})