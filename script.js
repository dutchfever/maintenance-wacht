/*
==========================================================
Maintenance Wacht
Scania Oudsbergen
Version 1.0
==========================================================
*/

const days = [
    "Zondag",
    "Maandag",
    "Dinsdag",
    "Woensdag",
    "Donderdag",
    "Vrijdag",
    "Zaterdag"
];

const months = [
    "januari",
    "februari",
    "maart",
    "april",
    "mei",
    "juni",
    "juli",
    "augustus",
    "september",
    "oktober",
    "november",
    "december"
];

const statusTitle = document.getElementById("statusTitle");
const statusBadge = document.getElementById("statusBadge");
const todayDate = document.getElementById("todayDate");
const clock = document.getElementById("clock");

const personName = document.getElementById("personName");
const personPhone = document.getElementById("personPhone");
const callButton = document.getElementById("callButton");

const officeCard = document.getElementById("officeCard");
const officeButtons = document.getElementById("officeButtons");

const planningList = document.getElementById("planningList");



/* ---------------------------------------------------
ISO WEEKNUMMER
--------------------------------------------------- */

function getWeekNumber(date){

    const d = new Date(Date.UTC(date.getFullYear(),date.getMonth(),date.getDate()));

    const dayNum = d.getUTCDay() || 7;

    d.setUTCDate(d.getUTCDate() + 4 - dayNum);

    const yearStart = new Date(Date.UTC(d.getUTCFullYear(),0,1));

    return Math.ceil((((d-yearStart)/86400000)+1)/7);

}


/* ---------------------------------------------------
KANTOORUREN?
--------------------------------------------------- */

function maintenancePresent(){

    const now = new Date();

    const day = now.getDay();

    const hour = now.getHours();

    const minute = now.getMinutes();

    const time = hour*60+minute;

    if(day===0) return false;

    if(day===6) return false;

    if(time<510) return false;

    if(time>=990) return false;

    return true;

}



/* ---------------------------------------------------
KLOK
--------------------------------------------------- */

function updateClock(){

    const now = new Date();

    const h = String(now.getHours()).padStart(2,"0");
    const m = String(now.getMinutes()).padStart(2,"0");
    const s = String(now.getSeconds()).padStart(2,"0");

    clock.textContent = `${h}:${m}:${s}`;

    todayDate.textContent =
        `${days[now.getDay()]} ${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;

}



/* ---------------------------------------------------
PLANNING
--------------------------------------------------- */

function currentTechnician(){

    const week = getWeekNumber(new Date());

    const result = planning.find(p=>p.week===week);

    if(!result) return null;

    return technicians[result.tech];

}



/* ---------------------------------------------------
BELKNOP
--------------------------------------------------- */

function updateTechnician(){

    const tech = currentTechnician();

    if(!tech){

        personName.textContent="Geen planning";

        personPhone.textContent="-";

        return;

    }

    personName.textContent=tech.naam;

    personPhone.textContent=tech.gsm;

    callButton.href="tel:"+tech.gsm;

}



/* ---------------------------------------------------
STATUS
--------------------------------------------------- */

function updateStatus(){

    if(maintenancePresent()){

        statusTitle.textContent="🟢 Maintenance aanwezig";

        statusBadge.className="status-badge status-green";

        officeCard.style.display="block";

        callButton.style.display="none";

    }

    else{

        statusTitle.textContent="🔴 Van wacht";

        statusBadge.className="status-badge status-red";

        officeCard.style.display="none";

        callButton.style.display="block";

    }

}



/* ---------------------------------------------------
KANTOORUREN KNOPPEN
--------------------------------------------------- */

function createOfficeButtons(){

    officeButtons.innerHTML="";

    technicians.forEach(t=>{

        const a=document.createElement("a");

        a.href="tel:"+t.gsm;

        a.className="office-button";

        a.textContent=`📞 ${t.naam}`;

        officeButtons.appendChild(a);

    });

}



/* ---------------------------------------------------
PLANNING OVERZICHT
--------------------------------------------------- */

function buildPlanning(){

    planningList.innerHTML="";

    planning.forEach(p=>{

        const tech=technicians[p.tech];

        const div=document.createElement("div");

        div.style.marginBottom="14px";

        div.innerHTML=
        `<strong>Week ${p.week}</strong><br>${tech.naam}`;

        planningList.appendChild(div);

    });

}



/* ---------------------------------------------------
START
--------------------------------------------------- */

createOfficeButtons();

buildPlanning();

updateTechnician();

updateStatus();

updateClock();

setInterval(()=>{

    updateClock();

    updateStatus();

},1000);

if("serviceWorker" in navigator){

    navigator.serviceWorker.register("sw.js");

}