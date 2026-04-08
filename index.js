import express from 'express';

const app = express();

app.use(express.json());

app.get('/', (req,res) => {
    res.send('hola mundo');
});

app.post('/', (req,res) =>{
    const {nombre, apellido} = req.body;
    res.send(`hola, ${nombre} ${apellido}`);
});

app.listen(3000, () =>{
    console.log('servidor funcionando en el puerto 3000');
});