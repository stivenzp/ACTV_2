const repo = require("../repositories/usuarios.repository");
const bcrypt = require("bcrypt");

module.exports = {
    async crearUsuario(data, callback) {
        repo.buscarPorEmail(data.email, async (err, rows) => {
            if (rows.length > 0) return callback("Correo ya existe");

            const encrypted = await bcrypt.hash(data.password, 10);

            const usuario = {
                nombre: data.nombre,
                documento: data.documento,
                email: data.email,
                telefono: data.telefono,
                rol: data.rol,
                password: encrypted
            };

            repo.crear(usuario, callback);
        });
    },

    listarUsuarios(callback) {
        repo.listar(callback);
    },

    actualizarUsuario(id, data, callback) {
        repo.actualizar(id, data, callback);
    },

    eliminarUsuario(id, callback) {
        repo.eliminar(id, callback);
    }
};
