import React, { useState, useEffect } from 'react';
import './App.css';

const API_URL = 'http://localhost:3000/api/consultas';

function App() {
    const [formData, setFormData] = useState({
        claveconsulta: '',
        nombre: '',
        apellidopa: '',
        apellidoma: '',
        telefono: '',
        fecha: '',
        hora: '',
        motivo: '',
        doctor: '',
        estado: 'Programada'
    });

    const [consultas, setConsultas] = useState([]);
    const [message, setMessage] = useState('');
    const [searchKey, setSearchKey] = useState('');
    const [showAll, setShowAll] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const showMessage = (msg) => {
        setMessage(msg);
        setTimeout(() => setMessage(''), 4000);
    };

    // REGISTRAR - POST
    const handleRegistrar = async () => {
        if (!formData.claveconsulta || !formData.nombre) {
            showMessage('Clave de consulta y nombre son obligatorios.');
            return;
        }
        setLoading(true);
        try {
            const res = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            const data = await res.json();
            if (res.ok) {
                showMessage('Consulta registrada exitosamente.');
                limpiarFormulario();
                cargarTodas();
            } else {
                showMessage(data.error || 'Error al registrar.');
            }
        } catch (error) {
            showMessage('Error de conexión con el servidor.');
        }
        setLoading(false);
    };

    // CONSULTAR - GET por clave o GET todas
    const handleConsultar = async () => {
        setLoading(true);
        try {
            if (searchKey) {
                const res = await fetch(`${API_URL}/${searchKey}`);
                if (res.ok) {
                    const data = await res.json();
                    setFormData(data);
                    setShowAll(false);
                    setMessage(`Consulta encontrada: ${data.claveconsulta}`);
                } else {
                    showMessage('No se encontró la consulta con esa clave.');
                    setFormData({
                        claveconsulta: searchKey,
                        nombre: '', apellidopa: '', apellidoma: '',
                        telefono: '', fecha: '', hora: '',
                        motivo: '', doctor: '', estado: 'Programada'
                    });
                }
            } else {
                await cargarTodas();
            }
        } catch (error) {
            showMessage('Error de conexión con el servidor.');
        }
        setLoading(false);
    };

    const cargarTodas = async () => {
        try {
            const res = await fetch(API_URL);
            const data = await res.json();
            if (res.ok) {
                setConsultas(data);
                setShowAll(true);
                setMessage(`Se encontraron ${data.length} consultas.`);
            }
        } catch (error) {
            showMessage('Error al cargar consultas.');
        }
    };

    // ACTUALIZAR - PUT
    const handleActualizar = async () => {
        if (!formData.claveconsulta) {
            showMessage('Debe especificar la clave de consulta para actualizar.');
            return;
        }
        setLoading(true);
        try {
            const res = await fetch(`${API_URL}/${formData.claveconsulta}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            const data = await res.json();
            if (res.ok) {
                showMessage('Consulta actualizada exitosamente.');
                cargarTodas();
            } else {
                showMessage(data.error || 'Error al actualizar.');
            }
        } catch (error) {
            showMessage('Error de conexión con el servidor.');
        }
        setLoading(false);
    };

    // ELIMINAR - DELETE
    const handleEliminar = async () => {
        if (!formData.claveconsulta) {
            showMessage('Debe especificar la clave de consulta para eliminar.');
            return;
        }
        if (!window.confirm(`¿Está seguro de eliminar la consulta ${formData.claveconsulta}?`)) {
            return;
        }
        setLoading(true);
        try {
            const res = await fetch(`${API_URL}/${formData.claveconsulta}`, {
                method: 'DELETE'
            });
            const data = await res.json();
            if (res.ok) {
                showMessage('Consulta eliminada exitosamente.');
                limpiarFormulario();
                cargarTodas();
            } else {
                showMessage(data.error || 'Error al eliminar.');
            }
        } catch (error) {
            showMessage('Error de conexión con el servidor.');
        }
        setLoading(false);
    };

    const limpiarFormulario = () => {
        setFormData({
            claveconsulta: '', nombre: '', apellidopa: '', apellidoma: '',
            telefono: '', fecha: '', hora: '', motivo: '', doctor: '', estado: 'Programada'
        });
        setSearchKey('');
        setShowAll(false);
    };

    const seleccionarConsulta = (consulta) => {
        setFormData(consulta);
        setSearchKey(consulta.claveconsulta);
        setShowAll(false);
    };

    return (
        <div className="app-container">
            <div className="form-card">
                <h1 className="title">Administración Dental</h1>
                <p className="subtitle">Clínica "Sonrisa" - Sistema de Consultas</p>

                {message && <div className="message">{message}</div>}

                <div className="form-section">
                    <div className="search-bar">
                        <input
                            type="text"
                            placeholder="Buscar por clave de consulta..."
                            value={searchKey}
                            onChange={(e) => setSearchKey(e.target.value)}
                            className="search-input"
                        />
                        <button onClick={handleConsultar} className="btn-consultar btn-sm">
                            Consultar
                        </button>
                        <button onClick={cargarTodas} className="btn-todas btn-sm">
                            Ver Todas
                        </button>
                    </div>
                </div>

                <div className="form-grid">
                    <div className="form-group">
                        <label>Clave Consulta:</label>
                        <input
                            type="text"
                            name="claveconsulta"
                            value={formData.claveconsulta}
                            onChange={handleChange}
                            maxLength={10}
                            placeholder="Ej: C001"
                        />
                    </div>

                    <div className="form-group">
                        <label>Nombre:</label>
                        <input
                            type="text"
                            name="nombre"
                            value={formData.nombre}
                            onChange={handleChange}
                            maxLength={30}
                            placeholder="Nombre del paciente"
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Apellido P.:</label>
                            <input
                                type="text"
                                name="apellidopa"
                                value={formData.apellidopa}
                                onChange={handleChange}
                                maxLength={30}
                            />
                        </div>
                        <div className="form-group">
                            <label>Apellido M.:</label>
                            <input
                                type="text"
                                name="apellidoma"
                                value={formData.apellidoma}
                                onChange={handleChange}
                                maxLength={30}
                            />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Teléfono:</label>
                            <input
                                type="text"
                                name="telefono"
                                value={formData.telefono}
                                onChange={handleChange}
                                maxLength={15}
                                placeholder="555-123-4567"
                            />
                        </div>
                        <div className="form-group">
                            <label>Fecha:</label>
                            <input
                                type="date"
                                name="fecha"
                                value={formData.fecha}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Hora:</label>
                            <input
                                type="time"
                                name="hora"
                                value={formData.hora}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="form-group">
                            <label>Estado:</label>
                            <select
                                name="estado"
                                value={formData.estado}
                                onChange={handleChange}
                            >
                                <option value="Programada">Programada</option>
                                <option value="Completada">Completada</option>
                                <option value="Cancelada">Cancelada</option>
                                <option value="Reprogramada">Reprogramada</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-group full-width">
                        <label>Motivo:</label>
                        <textarea
                            name="motivo"
                            value={formData.motivo}
                            onChange={handleChange}
                            maxLength={80}
                            placeholder="Motivo de la consulta..."
                            rows={2}
                        />
                    </div>

                    <div className="form-group full-width">
                        <label>Doctor:</label>
                        <input
                            type="text"
                            name="doctor"
                            value={formData.doctor}
                            onChange={handleChange}
                            maxLength={80}
                            placeholder="Médico asignado"
                        />
                    </div>
                </div>

                <div className="button-group">
                    <button onClick={handleRegistrar} className="btn-registrar" disabled={loading}>
                        Registrar
                    </button>
                    <button onClick={handleConsultar} className="btn-consultar" disabled={loading}>
                        Consultar
                    </button>
                    <button onClick={handleActualizar} className="btn-actualizar" disabled={loading}>
                        Actualizar
                    </button>
                    <button onClick={handleEliminar} className="btn-eliminar" disabled={loading}>
                        Eliminar
                    </button>
                </div>
            </div>

            {/* Tabla de consultas */}
            {showAll && consultas.length > 0 && (
                <div className="table-card">
                    <h2 className="table-title">Listado de Consultas ({consultas.length})</h2>
                    <div className="table-container">
                        <table className="consultas-table">
                            <thead>
                                <tr>
                                    <th>Clave</th>
                                    <th>Nombre</th>
                                    <th>Apellido P.</th>
                                    <th>Apellido M.</th>
                                    <th>Teléfono</th>
                                    <th>Fecha</th>
                                    <th>Hora</th>
                                    <th>Motivo</th>
                                    <th>Doctor</th>
                                    <th>Estado</th>
                                    <th>Acción</th>
                                </tr>
                            </thead>
                            <tbody>
                                {consultas.map((c) => (
                                    <tr key={c.claveconsulta}>
                                        <td>{c.claveconsulta}</td>
                                        <td>{c.nombre}</td>
                                        <td>{c.apellidopa}</td>
                                        <td>{c.apellidoma}</td>
                                        <td>{c.telefono}</td>
                                        <td>{c.fecha}</td>
                                        <td>{c.hora}</td>
                                        <td>{c.motivo}</td>
                                        <td>{c.doctor}</td>
                                        <td>
                                            <span className={`estado-badge estado-${c.estado?.toLowerCase()}`}>
                                                {c.estado}
                                            </span>
                                        </td>
                                        <td>
                                            <button
                                                onClick={() => seleccionarConsulta(c)}
                                                className="btn-select"
                                            >
                                                Seleccionar
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            <footer className="footer">
                <p>Administración Dental - Clínica "Sonrisa" | Proyecto 5</p>
                <p>Node.js + React + MySQL | CRUD Completo</p>
            </footer>
        </div>
    );
}

export default App;
