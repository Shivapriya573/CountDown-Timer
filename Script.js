const targetDate = new Date("January 1, 2027 00:00:00").getTime();
function updateCountdown() {
    const now=new Date().getTime();

    const difference= targetDate - now;

    if(difference <=0){
        document.getElementById("countDown").innerHTML="<h2>Happy New Year!💃🏻💃🏻💃🏻</h2>";
        return;
    }

    const days=Math.floor(difference/(1000*60*60*24));
    const hours=Math.floor((difference%(1000*60*60*24))/(1000*60*60));
    const minutes=Math.floor((difference%(1000*60*60))/(1000*60));
    const seconds=Math.floor((difference%(1000*60))/1000);


    document.getElementById("days").innerHTML=days;
    document.getElementById("hours").innerHTML=hours;
    document.getElementById("minutes").innerHTML=minutes;
    document.getElementById("seconds").innerHTML=seconds;
}
setInterval(updateCountdown, 1000)