module.exports = app;
});
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
const PORT = process.env.PORT;
    }
    else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Not Found');
    }
            }
            res.writeHead(201, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ status: "Success" }));
        });
        req.on('end', () => {
            try {
                const feedback = JSON.parse(bodyChunks);
                console.log(feedback);
            } catch (err) {
                console.error('Invalid JSON received:', err.message);
        // Runs when the stream has finished