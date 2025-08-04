const mongoose = require('mongoose');
const { Schema } = mongoose;

const productosSchema = new Schema({
    nombre: {
        type: String, required: [true, 'El nombre del producto es obligatorio'],
        trim: true
    },
    descripcion: {
        type: String, required: [true, 'La descripción del producto es obligatoria'],
        trim: true
    },
    Cantidad: {
        type: Number, required: [true, 'La descripción del producto es obligatoria'],
        min: [0, 'La cantidad no debe ser menor a cero']
    },
    ValorUnitario: {
        type: Number, required: [true, 'el valor unitario es obligatorio'],
        min: [0, 'La cantidad no debe ser menor a cero']
    },

});
module.exports = mongoose.model('productos', productosSchema);