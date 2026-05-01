const express = require('express');
const http = require('http');
const {Server} = require('socket.io');

const app = express();
const server=http.createServer(app);
const io=new Server(server);

app.set('view engine', 'ejs');
app.set('views', './views');

app.get('/', (req, res) => {
    res.render('index');
});

io.on('connection',(socket)=>{
    console.log('a user connected', socket.id);

    socket.on('join', username=>{
        console.log(`${username} joined the chat`);
        socket.username=username; //store the username in the socket object for later use
        io.emit('user_joined', `${username} has joined the chat`); //broadcast to all clients that a new user has joined
    })

    socket.on('sendMessage', message=>{
        console.log(`message from ${socket.username}: ${message}`);
        io.emit('new_message', `${socket.username}: ${message}`); //broadcast the message to all clients
    });
    socket.on('disconnect',()=>{
        console.log('user disconnected', socket.id);
        if(socket.username){
            io.emit('user_left', `${socket.username} has left the chat`); //broadcast to all clients that a user has left
        }
    });

        });



server.listen(3000,()=>{
    console.log('listening on *:3000');
});