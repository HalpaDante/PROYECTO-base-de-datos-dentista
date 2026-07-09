const express = require('express');
const router = express.Router();
const Consultas = require('../models/consultas');

// GET - Obtener todas las consultas
router.get('/consultas', async (req, res) => {
    try {
        const consultas = await Consultas.getAll();
        res.json(consultas);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET - Obtener una consulta por clave
router.get('/consultas/:claveconsulta', async (req, res) => {
    try {
        const consulta = await Consultas.getByKey(req.params.claveconsulta);
        if (!consulta) {
            return res.status(404).json({ error: 'Consulta no encontrada' });
        }
        res.json(consulta);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// POST - Crear una nueva consulta
router.post('/consultas', async (req, res) => {
    try {
        const { claveconsulta } = req.body;
        const existing = await Consultas.getByKey(claveconsulta);
        if (existing) {
            return res.status(409).json({ error: 'La clave de consulta ya existe' });
        }
        const id = await Consultas.create(req.body);
        res.status(201).json({ message: 'Consulta registrada exitosamente', id });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// PUT - Actualizar una consulta
router.put('/consultas/:claveconsulta', async (req, res) => {
    try {
        const existing = await Consultas.getByKey(req.params.claveconsulta);
        if (!existing) {
            return res.status(404).json({ error: 'Consulta no encontrada' });
        }
        const affected = await Consultas.update(req.params.claveconsulta, req.body);
        res.json({ message: 'Consulta actualizada exitosamente', affected });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// DELETE - Eliminar una consulta
router.delete('/consultas/:claveconsulta', async (req, res) => {
    try {
        const existing = await Consultas.getByKey(req.params.claveconsulta);
        if (!existing) {
            return res.status(404).json({ error: 'Consulta no encontrada' });
        }
        await Consultas.delete(req.params.claveconsulta);
        res.json({ message: 'Consulta eliminada exitosamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
