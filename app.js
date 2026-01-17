setInterval(()=>{
let date = new Date().toLocaleDateString("en-GB",{
weekday:"short",
day:"2-digit",
month:"long",
year:"numeric"
})
let time = new Date().toLocaleTimeString("en-GB",{
    hour:"2-digit",
    minute:"2-digit",
    second:"2-digit",
   hour12:"true"
})
document.getElementById("clock").innerHTML=
date+" | "+time
},1000)