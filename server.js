import express from 'express';
import path from 'path';

const __dirname = path.resolve();

const app = express();
const PORT = process.env.PORT || 3000;



app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    // res.send("Hello from the backend!")
    res.sendFile('index.html', { root: path.join(__dirname, 'public')});
})


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})