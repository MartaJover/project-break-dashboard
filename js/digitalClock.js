function checkTime(i){
    if(i<10){
        // add 0 before i
        i = "0" + i;
    }
    return i
}

function startTime(){
    let today = new Date()
    let h = today.getHours()
    let m = today.getMinutes()
    let s = today.getSeconds()
    m = checkTime(m)
    s = checkTime(s)
    document.querySelector("#digital-clock").innerHTML = h + ":" + m + ":" + s
    let timeout
    timeout
     = setTimeout(function() {
        startTime()
    }, 500)
}

function checkDate(i){
    if(i<10){
        // add 0 before i
        i = "0" + i;
    }
    return i
}

function showDate(){
    let today = new Date()
    let dia = today.getDate()
    let mes = today.getMonth()
    let año = today.getFullYear()
    dia = checkDate(dia)
    mes = checkDate(mes)
    document.querySelector("#fecha-hoy").innerHTML = dia + "/" + mes + "/" + año
}

function mensajeReloj(){
    let today = new Date()
    let h = today.getHours()
    let m = today.getMinutes()
    let minutosTotales = h * 60 + m
    let mensaje
    switch (true) {
        case minutosTotales >= 1 && minutosTotales <= 420:
            mensaje = "Es hora de descansar. Apaga y sigue mañana";
            break;
        case minutosTotales >= 421 && minutosTotales <= 720:
            mensaje = "Buenos días, desayuna fuerte y a darle al código";
            break;
        case minutosTotales >= 721 && minutosTotales <= 840:
            mensaje = "Echa un rato más pero no olvides comer";
            break;
        case minutosTotales >= 841 && minutosTotales <= 960:
            mensaje = "Espero que hayas comido";
            break;
        case minutosTotales >= 961 && minutosTotales <= 1080:
            mensaje = "Buenas tardes, el último empujón";
            break;
        case minutosTotales >= 1081 && minutosTotales <= 1320:
            mensaje = "Esto ya son horas extras, ... piensa en parar pronto";
            break;
        case minutosTotales >= 1321 && minutosTotales <= 0:
            mensaje = "Buenas noches, es hora de pensar en parar y descansar";
            break;
    }
    document.querySelector("#mensaje-reloj").textContent = mensaje;
}

export {startTime, showDate, mensajeReloj}