function calc(date){
    let now = new Date();
    let diff = Math.abs(now - date);
    let days = Math.floor(diff / (1000*60*60*24));
    return days + " days";
    }
    
    document.getElementById("love").innerText =
    calc(new Date("2023-06-05"));
    
    document.getElementById("meet").innerText =
    calc(new Date("2025-07-09"));
    
    let v = new Date("2026-02-14");
    let today = new Date();
    let left = Math.ceil((v-today)/(1000*60*60*24));
    document.getElementById("val").innerText =
    left + " days";