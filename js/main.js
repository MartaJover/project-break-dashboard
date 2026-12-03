import { footer, header} from "../templates/template.js";
import { mostrarFecha } from "./digitalClock.js";

const cajaFooter = document.querySelector("footer")
const cajaHeader = document.querySelector("header")
const cajaFecha = document.querySelector("#fecha")

cajaFooter.innerHTML = footer
cajaHeader.innerHTML = header
cajaFecha.innerHTML = mostrarFecha