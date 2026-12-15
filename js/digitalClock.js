// Para siempre tener dos dígitos
function checkTime(i){
    if(i<10){
        // añadir 0 antes de 1
        i = "0" + i;
    }
    return i
}

function startTime(){
    // Obtener fecha y hora completas
    let today = new Date()

    // Obtener horas, minutos y segundos a partir de Date()
    let h = today.getHours()
    let m = today.getMinutes()
    let s = today.getSeconds()

    // Minutos y segundos con dos dígitos
    m = checkTime(m)
    s = checkTime(s)

    // Encuentra el div y completa el html
    document.querySelector("#digital-clock").innerHTML = h + ":" + m + ":" + s
    
    // Actualiza cada medio segundo
    let timeout
    timeout
     = setTimeout(function() {
        startTime()
    }, 500)
}

// Para siempre tener dos dígitos
function checkDate(i){
    if(i<10){
        // añadir 0 antes de 1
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

    // Volvemos a definir las variables porque al estar definidas dentro de las funciones no se pueden reutilizar
    let h = today.getHours()
    let m = today.getMinutes()

    // Pasamos horas a minutos para que sea más fácil de calcular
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
    // Rellena el espacio del mensaje con el texto mensaje
    document.querySelector("#mensaje-reloj").textContent = mensaje;
}

export {startTime, showDate, mensajeReloj}