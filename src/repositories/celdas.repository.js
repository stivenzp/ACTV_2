const db = require("../database/connection");

module.exports = {
    crear(celda, callback) {
        db.query("INSERT INTO celdas(numero, tipo, estado) VALUES (?, ?, ?)",
            Object.values(celda), callback);
    },

    buscarPorNumero(num, callback) {
        db.query("SELECT * FROM celdas WHERE numero = ?", [num], callback);
    },

    listar(callback) {
        db.query("SELECT * FROM celdas", callback);
    },

    actualizar(id, data, callback) {
        db.query("UPDATE celdas SET tipo=?, estado=? WHERE id=?", [...Object.values(data), id], callback);
    },

    eliminar(id, callback) {
        db.query("DELETE FROM celdas WHERE id=?", [id], callback);
    }
};
