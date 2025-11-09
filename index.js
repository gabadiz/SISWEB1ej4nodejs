import express from "express";
import axios from "axios";
import * as cheerio from "cheerio";
import cron from "node-cron";

const app = express();

let datos = "Sin datos aún";
let datos2 = "Sin datos aún";
let imagen = "No se encontró imagen";

async function obtenerDatos() {
  
    const respuesta = await axios.get("https://www.thomann.es/");
    const $ = cheerio.load(respuesta.data);

    datos = $("h1").first().text();
    datos2 = $("title").text();
    imagen =  $("img").first().attr("src");
    datos += " | " + datos2;
    
    console.log("Datos actualizados:", datos);
    console.log("Imagen:", imagen);
 
}

cron.schedule("*/10 * * * * *", obtenerDatos);




app.get("/datos", (req, res) => {
  res.send(datos);
  res.send(`<img src="${imagen}" max-width="200px"/>`);
});

app.listen(3000, () => {
  console.log("Servidor iniciado en http://localhost:3000");
  obtenerDatos();
});