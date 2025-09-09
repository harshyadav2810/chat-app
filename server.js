const express=require('express')
const app=express()
const socketIo=require('socket.io')
const http=require('http')

const server=http.createServer(app)

const io=socketIo(server)

app.use(express.static('public'))

const users=new Set()

io.on('connection',(socket)=>{
    console.log('an user is now connected')


//handle the users when they are added
socket.on('join',(username)=>{
    users.add(username)
    socket.username=username


//sabko batao kli user add hua hai

io.emit('userJoined',username)
//list ko update karke sabko bhejo

io.emit('userList',Array.from(users))
})

socket.on('chatmessage',(message)=>{

    io.emit('chatmessage',message)


})

socket.on('disconnect',()=>{

    console.log('user is disonnected',socket.username)

    users.forEach((user)=>{
        if(user===socket.username){
            users.delete(user)
            io.emit('userleft',user)

            io.emit('userList',Array.from(users))
        }
    })
})

})









const port=3000

server.listen(port,()=>{
    console.log('server is listening to the port')
})

