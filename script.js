const startBtn = document.querySelector(".start");
const resetBtn = document.querySelector(".reset");
const stopBtn = document.querySelector(".stop");
const displaySpan = document.querySelector(".display")

//set interval function -> calls the passed function after a specified delay.

let intervalId;
let startTime;

startBtn.addEventListener("click", () => handleClick("start"));
resetBtn.addEventListener("click", () => handleClick("reset"));
stopBtn.addEventListener("click", () => handleClick("stop"));

function handleClick (type){

    if (type == "start"){
          if (intervalId){
            return;
          }

//Current Time
          startTime = new Date();

          intervalId = setInterval(() => {
              const difference = new Date() - startTime;

              const hours = Math.floor(difference / (1000 * 60 * 60));
              const minutes = Math.floor((difference % 3_600_000) / 60_000);
              const seconds = Math.floor((difference % 3_600_000) % 60_000) / 1000;

              displaySpan.textContent = `${addPadstart(hours)}:${addPadstart(minutes)}:${addPadstart(seconds)}`;
          },1000)


        return;
    }
    if (type == "stop"){
        if(!intervalId)
            return;
        clearInterval(intervalId);
        intervalId = undefined;
        return;
    }

    if (type == "reset"){
        if (intervalId)
            return;
        displaySpan.textContent = "00:00:00"
    }
}

function addPadstart(value){
    return String(value).padStart(2, "0");
}