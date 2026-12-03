import { footer, header} from "../templates/template.js";
import {startTime, showDate} from "./digitalClock.js";

const cajaFooter = document.querySelector("footer")
const cajaHeader = document.querySelector("header")
const cajaFecha = document.querySelector("#digital-clock")

cajaFooter.innerHTML = footer
cajaHeader.innerHTML = header
cajaFecha = startTime