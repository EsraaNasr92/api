const express = require('express');
const app = express();
const PORT = 8080;

app.use(express.json())

app.get('/tshirt', (req, res) => {
    res.status(200).send({
        tshirt: "*",
        size: 'large'
    })
});

app.post('/tshirt/:id', (req, res) => {
    const { id } = req.params;
    const{ logo } = req.body;

    if(!logo){
        return res.status(418).send({
            message: ' We need  logo here'
        });
    }

    res.send({
        tshirt: `T-shirt with your ${logo} and ID of ${id}`
    })
})

app.listen(
    PORT,
    () => console.log(`It's alive on http://localhost:${PORT}`)
)
