const service = require("../services/usuarios.service");

module.exports = {
    registrar(req, res) {
        service.crearUsuario(req.body, (err, result) => {
            if (err) return res.status(400).json({ error: err });
            res.json({ message: "Usuario registrado", id: result.insertId });
        });
    },

    listar(req, res) {
        service.listarUsuarios((err, usuarios) => {
            res.json(usuarios);
        });
    },

    actualizar(req, res) {
        service.actualizarUsuario(req.params.id, req.body, () => {
            res.json({ message: "Usuario actualizado" });
        });
    },

    eliminar(req, res) {
        service.eliminarUsuario(req.params.id, () => {
            res.json({ message: "Usuario eliminado" });
        });
    }
};
