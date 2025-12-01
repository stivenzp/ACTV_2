const repo = require("../repositories/celdas.repository");

module.exports = {
    crearCelda(data, callback) {
        repo.buscarPorNumero(data.numero, (err, rows) => {
            if (rows.length > 0) return callback("Número de celda ya existe");

            repo.crear(data, callback);
        });
    },

    listar(callback) {
        repo.listar(callback);
    },

    actualizar(id, data, callback) {
        repo.actualizar(id, data, callback);
    },

    eliminar(id, callback) {
        repo.eliminar(id, callback);
    }
};
