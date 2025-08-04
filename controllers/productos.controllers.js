const Productos = require('../models/productos.models');
const productosController = {};

productosController.getProductos = async (req, res) => {
    const productos = await Productos.find();
    res.json(productos);
}

productosController.createProductos = async (req, res) => {
    const productos = new Productos(req.body);
    await productos.save();
    res.json({ status: 'Producto creado' });
}
productosController.updateProductos = async (req, res) => {
    const { id } = req.params;
    const producto = {
        nombre: req.body.nombre,
        descripcion: req.body.descripcion,
        Cantidad: req.body.Cantidad,
        ValorUnitario: req.body.ValorUnitario

    };
    await Productos.findByIdAndUpdate(id, {$set:producto}, {new:true});
    res.json({status: 'El producto fue actualizado'});
}
productosController.eliminarProductos = async (req, res) => {
    
    await Productos.findByIdAndDelete(req.params.codigo);
    res.json({status: 'El producto fue eliminado'});
};
module.exports= productosController;