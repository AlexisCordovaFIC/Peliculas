import express from 'express'
import bodyParser from 'body-parser';
import rutaPeliculas from './routes/ruta-peliculas.js'
import fs from 'fs'
import path from 'path'

const port = 3000
const app = express()

app.use(bodyParser.json())

const logger = (req, res, next) => {
    const log = (`${new Date().toLocaleString()} - ${req.method} en ${req.url} \n`);
    const ruta = path.join(import.meta.dirname, 'log.txt');
    fs.appendFileSync(ruta, log);
    next();
}

const validarApiKey = (req, res, next) => {
    const apiKey = req.query.key;
    if (apiKey === '12345') {
        next();
    } else {
        res.status(403).send('Acceso Prohibido: API Key inválida');
    }
};

// Ruta pública
app.get('/', (req, res) => {
    res.send('API - OK')
})

// Middlewares
app.use(logger)
app.use(validarApiKey)
app.use('/peliculas', rutaPeliculas)

// Listen
app.listen(port, () => {
    console.log(`Servicio iniciado en puerto ${port}`)
})