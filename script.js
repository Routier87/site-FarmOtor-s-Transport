
const webhook="PASTE_DISCORD_WEBHOOK";

const drivers=[
{name:"Chauffeur 1",role:"Conducteur"},
{name:"Chauffeur 2",role:"Conducteur"},
{name:"Chauffeur 3",role:"Conducteur"},
{name:"Chauffeur 4",role:"Conducteur"},
{name:"Chauffeur 5",role:"Conducteur"}
];

const container=document.getElementById("drivers");

if(container){

drivers.forEach(d=>{

let div=document.createElement("div");
div.className="driver";
div.innerHTML=`🚛 ${d.name} <br> ${d.role}`;
container.appendChild(div);

});

}

function createConvoy(){

const depart=document.getElementById("depart")?.value;
const arrivee=document.getElementById("arrivee")?.value;
const date=document.getElementById("date")?.value;
const heure=document.getElementById("heure")?.value;
const serveur=document.getElementById("serveur")?.value;

fetch(webhook,{
method:"POST",
headers:{'Content-Type':'application/json'},
body:JSON.stringify({
content:`🚛 FarmOtor's Transport

PROGRAMME CONVOI

Départ : ${depart}
Arrivée : ${arrivee}

Date : ${date}
Heure : ${heure}

Serveur : ${serveur}`
})
});

alert("Programme envoyé sur Discord");

}
