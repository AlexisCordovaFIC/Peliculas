import express from 'express'
import service from '../services/serv-peliculas.js'

const router = express.Router()

router.get('/', async (req, res) => {
    try {
        const data = await service.getPeliculas();
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const data = await service.getPeliculaById(id);
        if (data) {
            res.json(data);
        } else {
            res.status(404).json({ error: 'Película no encontrada' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.post('/', async (req, res) => {
    try {
        const body = req.body;
        const data = await service.createPelicula(body);
        res.status(201).json(data);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const body = req.body;
        const data = await service.updatePelicula(id, body);
        if (data) {
            res.json(data);
        } else {
            res.status(404).json({ error: 'Película no encontrada' });
        }
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const data = await service.deletePelicula(id);
        if (data) {
            res.status(204).send();
        } else {
            res.status(404).json({ error: 'Película no encontrada' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

export default router