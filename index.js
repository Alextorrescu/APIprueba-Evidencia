const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const app = express();
const { mongooseConnect } = require('./database');
app.set('port', process.env.PORT || 3000);
app.use(morgan('dev'));
app.use(express.json());
app.use(cors({ origin: 'http://localhost/4200' }));
app.use('/productos', require('./routes/productos.routes'));
app.listen(app.get('port'), () => {
    console.log('Puerto ocupado', app.get('port'))
});