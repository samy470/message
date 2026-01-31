const express = require('express');
const app = express();
const http = require('http');
const {Server} = require('socket.io');
const cors = require('cors');

app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: 'http://localhost:3000',
        methods: ['GET', 'POST']
    }
})

io.on('connection', (s) => {
    console.log('connected');

    s.on('join', (data) => {
        s.join(data);
    })

    s.on('send', (data) => {
        io.to(data.room).emit('recieve', data)
    })
})

server.listen(5000, () => {
    console.log('sever is running')
})