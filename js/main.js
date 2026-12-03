import { footer, header} from "../templates/template.js";
import {startTime, showDate} from "./digitalClock.js";
import numeroRandom from "./backgroundGenerator.js";

const cajaFooter = document.querySelector("footer")
const cajaHeader = document.querySelector("header")

cajaFooter.innerHTML = footer
cajaHeader.innerHTML = header