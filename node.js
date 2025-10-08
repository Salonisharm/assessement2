const server=require("http")
server.createServer((req,res)=>{
  res.write("HELLO NODE.JS")
  res.end("")
}).listen(4000,()=>{
  console.log("HELLO NODE.JS")
})