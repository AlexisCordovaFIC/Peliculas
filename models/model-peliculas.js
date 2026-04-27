import db from './db.js'
import {DataTypes} from 'sequelize'

const Pelicula = db.define('Pelicula', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true

    },
    pelicula: {
        type: DataTypes.STRING
    },
    lanzamiento: {
      type: DataTypes.STRING  
    },
    genero: {
        type: DataTypes.STRING
    },

    duracion: {
        type: DataTypes.STRING
    }
})

export default Pelicula