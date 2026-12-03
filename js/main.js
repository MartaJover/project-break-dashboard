import { footer, header} from "../templates/template.js";
import {startTime, showDate} from "./digitalClock.js";
import numeroRandom from "./backgroundGenerator.js";
import creatWidgetReloj from "./crearWidget.js";

const cajaFooter = document.querySelector("footer")
const cajaHeader = document.querySelector("header")
let widgetReloj = document.querySelector("#clock-widget")

cajaFooter.innerHTML = footer
cajaHeader.innerHTML = header
widgetReloj.innerHTML = creatWidgetReloj()
startTime()
showDate()