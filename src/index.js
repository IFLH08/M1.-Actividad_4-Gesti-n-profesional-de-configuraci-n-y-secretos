// src/index.js
require('dotenv').config(); // Magia para leer el archivo .env
const express = require('express');

const app = express();

// Extrayendo variables de entorno (Fase 2)
const PORT = process.env.PORT || 3000;
const APP_NAME = process.env.APP_NAME;
const NODE_ENV = process.env.NODE_ENV;

app.get('/', (req, res) => {
    res.json({
        mensaje: `Hola desde ${APP_NAME}!`,
        ambiente: NODE_ENV,
        nota: "Configuración y secretos cargados correctamente."
    });
});

app.listen(PORT, () => {
    console.log(`✅ Servidor levantado en el puerto: ${PORT}`);
    console.log(`🌍 Ambiente actual: ${NODE_ENV}`);
});