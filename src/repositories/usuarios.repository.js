const db = require("../database/connection");

module.exports = {
    crear(usuario, callback) {
        const sql = `INSERT INTO usuarios(nombre, documento, email, telefono, rol, password)
                     VALUES (?, ?, ?, ?, ?, ?)`;
        db.query(sql, Object.values(usuario), callback);
    },

    buscarPorEmail(email, callback) {
        db.query("SELECT * FROM usuarios WHERE email = ?", [email], callback);
    },

    listar(callback) {
        db.query("SELECT * FROM usuarios", callback);
    },

    actualizar(id, datos, callback) {
        const sql = `UPDATE usuarios SET nombre=?, email=?, telefono=?, rol=? WHERE id=?`;
        db.query(sql, [...Object.values(datos), id], callback);
    },

    eliminar(id, callback) {
        db.query("DELETE FROM usuarios WHERE id = ?", [id], callback);
    }
};
