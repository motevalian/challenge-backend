import express from 'express';

const app = express();

app.use(express.json());

app.post('/calculate', (req, res) => {
    let array = req.body;
    res.status(200).send({
        message: 'prepared',
        data: array.reduce((a, b) => a + b, 0),
        success: true
    });
});

app.listen(3000, () => {
    console.log(`🚀 Server listening on port 3000`);
});