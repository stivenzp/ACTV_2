const mysql = require("mysql2");

const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "parqueadero"
});

connection.connect();
module.exports = connection;
