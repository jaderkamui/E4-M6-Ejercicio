const express = require('express');
const hbs = require('hbs');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Configuración
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Ruta principal - mostrar mensajes
app.get('/', (req, res) => {
  let mensajes = [];

  try {
    const data = fs.readFileSync('mensajes.json', 'utf-8');
    mensajes = JSON.parse(data);
  } catch (error) {
    console.error('Error leyendo mensajes.json:', error);
    // Si no existe o está corrupto → empezamos con array vacío
  }

  res.render('mensajes', { mensajes });
});

// Ruta para guardar nuevo mensaje
app.post('/nuevo-mensaje', (req, res) => {
  const { usuario, mensaje } = req.body;

  if (!usuario || !mensaje) {
    return res.status(400).send('Faltan datos');
  }

  let mensajes = [];

  try {
    const data = fs.readFileSync('mensajes.json', 'utf-8');
    mensajes = JSON.parse(data);
  } catch (error) {
    // Si no existe → array vacío
  }

  const nuevoMensaje = {
    usuario: usuario.trim(),
    mensaje: mensaje.trim(),
    fecha: new Date().toLocaleString('es-CL')
  };

  mensajes.push(nuevoMensaje);

  try {
    fs.writeFileSync('mensajes.json', JSON.stringify(mensajes, null, 2), 'utf-8');
  } catch (error) {
    console.error('Error escribiendo mensajes.json:', error);
    return res.status(500).send('Error al guardar el mensaje');
  }

  res.redirect('/');
});

app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});