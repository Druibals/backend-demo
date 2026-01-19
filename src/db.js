const { Pool } = require('pg');

const pool = new Pool({
    host: process.env.PGHOST,
    port: Number(process.env.PGPORT),
    user: process.env.PGUSER,
    password: process.env.PGPASSWORD,
    database: process.env.PGDATABASE,
});

module.exports = { pool };

/**
 * CONFIGURACIÓN DE CONEXIÓN A BASE DE DATOS
 * 
 * Este archivo establece y exporta un pool de conexiones a PostgreSQL.
 * 
 * BLOQUE 1 - Importaciones:
 * Se importa la clase Pool del módulo 'pg' para gestionar conexiones
 * a la base de datos de manera eficiente.
 * 
 * BLOQUE 2 - Inicialización del Pool:
 * Se crea una instancia del pool con las credenciales obtenidas de
 * variables de entorno (host, puerto, usuario, contraseña y nombre
 * de la base de datos). Esto permite mantener la configuración segura
 * y flexible según el ambiente de ejecución.
 * 
 * BLOQUE 3 - Exportación:
 * Se exporta el pool para que otros módulos de la aplicación puedan
 * utilizarlo para realizar consultas a la base de datos.
 */