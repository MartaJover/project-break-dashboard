// Importamos las funciones y plantillas que necesita cada parte de la página
import { footer, header} from "../templates/template.js";
import {startTime, showDate, mensajeReloj} from "./digitalClock.js";
import numeroRandom from "./backgroundGenerator.js";
import {creatWidgetReloj, crearWidgetContrasena, crearWidgetLinks, crearWidgetWeather} from "./crearWidget.js";
import { widgetSetup } from "./keyGenerator.js";
import cambiarFondo from "./backgroundGenerator.js";
import createLink from "./shortList.js";
import cargarWeather from "./weatherStation.js";

// Cambiamos el fondo al cargar la página
cambiarFondo()

// Buscamos los elementos de la página donde se mostrarán header y footer
const cajaFooter = document.querySelector("footer")
const cajaHeader = document.querySelector("header")

// Buscamos los elementos de la página donde se mostrarán los widgets
let widgetReloj = document.querySelector("#clock-widget")
let widgetContrasena = document.querySelector("#key-widget")
let widgetLinks = document.querySelector("#links-widget")
let widgetWeather = document.querySelector("#weather-widget")

// Comprobamos qué widgets existen y ejecutamos solo los que aparecen en esta página
if(widgetReloj){
    widgetReloj.innerHTML = creatWidgetReloj()
    startTime()
    showDate()
    mensajeReloj()
}

if(widgetContrasena){
    widgetContrasena.innerHTML = crearWidgetContrasena()
    widgetSetup()
}

if(widgetLinks){
    widgetLinks.innerHTML = crearWidgetLinks()
    createLink()
}

if(widgetWeather){
    widgetWeather.innerHTML = crearWidgetWeather()
    cargarWeather()
}

// Añadimos la navegación común a todas las páginas
cajaFooter.innerHTML = footer
cajaHeader.innerHTML = header
