const socket=io()

const chat=document.getElementById('chat')
const usersList=document.getElementById('users')
const messageForm=document.getElementById('message-form')
const messageInput=document.getElementById('message-input')

const username=prompt('enter your name')
if(username){
socket.emit('join',username)}

socket.on('userJoined',(user)=>{
    addmessage(`${user} has joined the chat `)

})

socket.on('userleft',(user)=>{
    addmessage(`${user} has left the chat`)
})  
socket.on('userList',(users)=>{
    usersList.innerHTML=users.map((user)=> `<li>${user}</li>`).join("")

})

//handle the chat messages

messageForm.addEventListener('submit',(event)=>{
    event.preventDefault()

    const extractmsg= messageInput.value.trim()
    if(extractmsg){
        socket.emit('chatmessage',{
           username,
            text:extractmsg
        })

        messageInput.value=""
    }
})

socket.on('chatmessage',(message)=>{
    addmessage(`${message.username}: ${message.text}`)

})











function addmessage(input){
    const messageElement= document.createElement('div')
    messageElement.textContent=input
    chat.appendChild(messageElement)
    chat.scrollTop = chat.scrollHeight
}