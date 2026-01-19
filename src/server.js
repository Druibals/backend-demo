/**
 * @file server.js
 * @description Este archivo configura un servidor Express para la aplicación backend-demo.
 * 
 * Realiza las siguientes funciones:
 * 
 * - Carga variables de entorno desde un archivo .env utilizando dotenv.
 * - Inicializa una aplicación Express y la configura para analizar cuerpos de solicitudes JSON.
 * - Define un endpoint de verificación de estado (`/health`) que devuelve una respuesta JSON indicando que el servicio está en funcionamiento.
 *   - **Método**: GET
 *   - **Respuesta**: `{ ok: true, service: "backend-demo", time: "timestamp" }`
 * 
 * - Define un endpoint de base de datos (`/db`) que consulta la base de datos y devuelve el resultado.
 *   - **Método**: GET
 *   - **Respuesta Exitosa**: `{ ok: true, db: true, result: { one: 1 } }`
 *   - **Respuesta de Error**: `{ ok: false, db: false, error: "error message" }` con estado 500.
 * 
 * - Inicia el servidor en un puerto especificado, predeterminando a 3000 si la variable de entorno PORT no está configurada, y registra un mensaje indicando que el servidor está en funcionamiento.
 */

require("dotenv").config();

const express = require("express");
const { pool } = require("./db");

const app = express();
app.use(express.json());

app.get("/health", (req, res) => {
    res.json({ ok: true, service: "backend-demo", time: new Date().toISOString() });
});

app.get("/db", async (req, res) => {
    try {
        const result = await pool.query("SELECT 1 as one");
        res.json({ ok: true, db: true, result: result.rows[0] });
    } catch (error) {
        res.status(500).json({ ok: false, db: false, error: err.message });
    }
});

const port = Number(process.env.PORT) || 3000;
app.listen(port, "0.0.0.0", () => {
    console.log(`backend-demo listening on port ${port}. Server is running...`);
});

