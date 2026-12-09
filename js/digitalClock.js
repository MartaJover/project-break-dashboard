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
    
}

export {startTime, showDate}