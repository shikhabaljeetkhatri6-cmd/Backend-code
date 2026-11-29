const WebSocket = require('ws');
const wsServer =new WebSocket.Server({ port: 8080 });

wsServer.on('connection', (socket) => {
    socket.on('message', (msg) => {
        socket.send(`Message: ${msg}`);
    });

    socket.on('error', (err) => {
        console.error('Socket error:', err);
    });
    socket.on('close', () => {
        console.log('Client disconnected');
    });
});