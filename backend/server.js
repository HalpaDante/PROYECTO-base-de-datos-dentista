const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const routes = require('./routes/routes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir archivos estáticos del frontend
app.use(express.static(path.join(__dirname, '..', 'frontend', 'build')));

// API Routes
app.use('/api', routes);

// Servir la app de React para cualquier ruta no-API
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'frontend', 'build', 'index.html'));
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`\n========================================`);
    console.log(`  SERVIDOR ADMINISTRACIÓN DENTAL`);
    console.log(`  Corriendo en: http://localhost:${PORT}`);
    console.log(`  API: http://localhost:${PORT}/api/consultas`);
    console.log(`========================================\n`);
});
