const { readDB, writeDB } = require('../config/db');

class Consultas {

    static getAll() {
        const db = readDB();
        const sorted = db.consultas.sort((a, b) => {
            if (a.fecha && b.fecha) {
                if (a.fecha < b.fecha) return -1;
                if (a.fecha > b.fecha) return 1;
                if (a.hora && b.hora) {
                    if (a.hora < b.hora) return -1;
                    if (a.hora > b.hora) return 1;
                }
            }
            return 0;
        });
        return sorted;
    }

    static getByKey(claveconsulta) {
        const db = readDB();
        return db.consultas.find(c => c.claveconsulta === claveconsulta) || null;
    }

    static create(data) {
        const db = readDB();
        const newConsulta = {
            claveconsulta: data.claveconsulta,
            nombre: data.nombre,
            apellidopa: data.apellidopa,
            apellidoma: data.apellidoma,
            telefono: data.telefono || '',
            fecha: data.fecha || '',
            hora: data.hora || '',
            motivo: data.motivo || '',
            doctor: data.doctor || '',
            estado: data.estado || 'Programada'
        };
        db.consultas.push(newConsulta);
        writeDB(db);
        return db.consultas.length;
    }

    static update(claveconsulta, data) {
        const db = readDB();
        const index = db.consultas.findIndex(c => c.claveconsulta === claveconsulta);
        if (index === -1) return 0;
        db.consultas[index] = {
            ...db.consultas[index],
            nombre: data.nombre,
            apellidopa: data.apellidopa,
            apellidoma: data.apellidoma,
            telefono: data.telefono,
            fecha: data.fecha,
            hora: data.hora,
            motivo: data.motivo,
            doctor: data.doctor,
            estado: data.estado
        };
        writeDB(db);
        return 1;
    }

    static delete(claveconsulta) {
        const db = readDB();
        const index = db.consultas.findIndex(c => c.claveconsulta === claveconsulta);
        if (index === -1) return 0;
        db.consultas.splice(index, 1);
        writeDB(db);
        return 1;
    }
}

module.exports = Consultas;
