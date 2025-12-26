const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
    if (req.url === '/index.html' || req.url === '/') {
        fs.readFile('index.html', (err, data) => {
            if (err) {
                res.end("Server error")
                return;
            }
            res.setHeader('Content-Type', 'text/html');
            res.end(data);
        })
    }
    else if (req.url === '/about') {
        fs.readFile('about.html', (err, data) => {
            if (err) {
                res.end("Server error")
                return;
            }
            res.setHeader('Content-Type', 'text/html');
            res.end(data);
        })
    }
    else if (req.url === '/contact-me') {
        fs.readFile('contact-me.html', (err, data) => {
            if (err) {
                res.end("Server error")
                return;
            }
            res.setHeader('Content-Type', 'text/html');
            res.end(data);
        })
    }
    else {
        fs.readFile('404.html', (err, data) => {
            res.setHeader('Content-Type', 'text/html');
            res.end(data);
        })
    }
})

server.listen(8080, () => {
    console.log("test");
})