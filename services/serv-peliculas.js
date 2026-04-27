import Pelicula from '../models/model-peliculas.js'

async function getPeliculas() {
    const data = await Pelicula.findAll();
    return data;
}

async function getPeliculaById(id) {
    const data = await Pelicula.findByPk(id);
    return data;
}

async function createPelicula(body) {
    const data = await Pelicula.create(body);
    return data;
}

async function updatePelicula(id, body) {
    await Pelicula.update(body, { where: { id } });
    const data = await Pelicula.findByPk(id);
    return data;
}

async function deletePelicula(id) {
    const data = await Pelicula.destroy({ where: { id } });
    return data;
}

export default {
    getPeliculas,
    getPeliculaById,
    createPelicula,
    updatePelicula,
    deletePelicula
}