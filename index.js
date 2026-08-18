import { conn } from "./src/config/database.js";
import { PORT_SERVER, HOST_SERVER } from "./src/config/credentials.js";
import express from "express"

const app = express()
app.listen(PORT_SERVER, () => {
    console.log(`Servidor funcionando de forma correcta en el puerto ${PORT_SERVER} y la URL es ${HOST_SERVER+PORT_SERVER}`)
})

conn.authenticate()
 .then(() => {
    console.log("Conexion exitosa con la base de datos")
 })
  .catch((error) => {
    console.log("Error de comunicacion a la base de datos: " + error)
  })