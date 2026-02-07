const locations = [
    {name: "Brighton", address: "5 Faneuil St, Brighton, MA 02135, Vereinigte Staaten"},
    {name: "Brookline", address : "143 Harvard St, Brookline, MA 02446, Vereinigte Staaten"},
    {name: "Chelsea", address : "294 Eastern Ave, Chelsea, MA 02150, Vereinigte Staaten"},
    {name: "Roslindale", address : "565 American Legion Hwy, Roslindale, MA 02131, Vereinigte Staaten"},
    {name: "Dorchester", address : "25 W Howell St, Dorchester, MA 02125, Vereinigte Staaten"},
    {name: "Quincy", address : "147 Coddington St, Quincy, MA 02169, Vereinigte Staaten"},
    {name: "Marlborough", address : "123 Boston Post Rd, Marlborough, MA 01752, USA"},
    {name: "Medford", address : "485 Boston Ave, Medford, MA 02155, USA"},
    {name: "Woburn", address : "295 Mishawum Rd, Woburn, MA 01801, Vereinigte Staaten"},
    {name: "Warwick", address : "1390 Bald Hill Rd, Warwick, RI 02886, Vereinigte Staaten"},
    {name: "Coventry", address : "10 Arnold Rd, Coventry, RI 02816, USA"},
    {name: "East Greenwich", address : "155 Frenchtown Rd, East Greenwich, RI 02818, USA"},
    {name: "Portland", address : "1185 Forest Ave, Portland, ME 04103, Vereinigte Staaten"},
    {name: "South Portland", address : "425 Gorham Rd, South Portland, ME 04106, Vereinigte Staaten"},
    {name: "Biddeford", address : "102 Elm St, Biddeford, ME 04005, Vereinigte Staaten"},
    {name: "Salem", address : "113 N Broadway, Salem, NH 03079, Vereinigte Staaten"},
    {name: "Milwaukee", address : "1635 S 1st St, Milwaukee, WI 53204, Vereinigte Staaten"},
    {name: "Wauwatosa", address : "11333 W Locust St, Wauwatosa, WI 53222, Vereinigte Staaten"},
    {name: "Racine", address : "5120 Washington Ave, Racine, WI 53406, Vereinigte Staaten"},
    {name: "West Bend", address : "1515 S Main St, West Bend, WI 53095, Vereinigte Staaten"},
    {name: "Framingham", address : "1181 Worcester Rd, Framingham, MA 01701, Vereinigte Staaten"},

]

const input = document.querySelector(".input-for-location");
const suggestions = document.getElementById("suggestions");
const result = document.getElementById("result");
const button = document.getElementById("find-button");

input.addEventListener("input", function() {
    const value = input.value.trim().toLowerCase();
    suggestions.innerHTML = "";

    if(value){
        const mathes = locations.filter(loc => loc.name.toLowerCase().includes(value));
        mathes.forEach(match => {
            const div = document.createElement("div");
            div.textContent = match.name;
            div.style.backgroundColor = "#E1D0D5";
            div.style.color = "white";
            div.style.padding = "5px";
            div.style.cursor = "pointer";
            div.style.marginBottom = "2px";

            div.addEventListener("click", () => {
                input.value = match.name;
                suggestions.innerHTML = "";
            });
            suggestions.appendChild(div);
        });
    }
});
input.addEventListener("mousedown",function(){
    setTimeout(() => suggestions.innerHTML = "", 100);
});


button.addEventListener("click", function(e) {
    e.preventDefault();
    const entered = input.value.trim().toLowerCase();
    const found = locations.find(loc => loc.name.toLowerCase() === entered);
     
    if(found){
        window.open("https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(found.address), "_blank");
        input.value = "";
        suggestions.innerHTML = "";
    } else{
       alert("Location not found");
    }
});