const express = require('express');
const http = require('http');
const WebSocket = require('socket.io'); // Updated import for socket.io
const app = express();
const port = 8080;
const server = http.createServer(app);

const io = new WebSocket.Server(server,{
    cors: {
        origin: "http://localhost:8080",
        methods: ["GET", "POST"]
    }
});   

io.on('connection', (socket) => {
    console.log("Socket connected:", socket.id)
    socket.on('message', (msg) => {
        //socket.emit("message", msg);
        io.emit("message", msg); // Broadcast the message to all connected clients
    });
    socket.on('disconnect', () => {
        console.log("Socket disconnected:", socket.id)
    });
});

server.listen(port, () => {
    console.log("Server connected");
});