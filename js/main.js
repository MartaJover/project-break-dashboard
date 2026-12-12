import { footer, header} from "../templates/template.js";
import {startTime, showDate, mensajeReloj} from "./digitalClock.js";
import numeroRandom from "./backgroundGenerator.js";
import {creatWidgetReloj, crearWidgetContrasena, crearWidgetLinks} from "./crearWidget.js";
import { widgetSetup } from "./keyGenerator.js";
import cambiarFondo from "./backgroundGenerator.js";
import createLink from "./shortList.js";

cambiarFondo()

const cajaFooter = document.querySelector("footer")
const cajaHeader = document.querySelector("header")

let widgetReloj = document.querySelector("#clock-widget")
let widgetContrasena = document.querySelector("#key-widget")
let widgetLinks = document.querySelector("#links-widget")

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

cajaFooter.innerHTML = footer
cajaHeader.innerHTML = header
