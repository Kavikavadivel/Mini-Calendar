const MonthNameEl=document.getElementById("month-name");
const DayNameEl=document.getElementById("day-name");
const DayNumberEl=document.getElementById("day-number");
const yearEl=document.getElementById("year");

const date=new Date();
const month=date.getMonth()
MonthNameEl.innerText= date.toLocaleDateString("en",{
    month:"long"
})

DayNameEl.innerText=date.toLocaleTimeString("en",{
    weekday: "long"
})

DayNumberEl.innerText=date.getDate()
yearEl.innerText=date.getFullYear()
