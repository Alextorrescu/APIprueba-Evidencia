const mongoose = require('mongoose');
const BaseDatos = 'mongodb+srv://alextorrescu:OjDWlWT75DILz2j3@gestionproductos.pzwmqaw.mongodb.net/APIPrueba?retryWrites=true&w=majority&appName=GestionProductos';
mongoose.connect(BaseDatos)
    .then(BaseDatos => console.log('Conexión exitosa'))
    .catch(err => console.error(err));
module.exports = mongoose;