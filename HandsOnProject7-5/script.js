// Hands-on Project 7-5
// Mohammed Awuf
// December 2, 2026
"use strict";
var delivInfo = {};
var delivSummary = document.getElementById("deliverTo");
var foodInfo = {};
var foodSummary = document.getElementById("order");

function processDeliveryInfo() {
    var prop;
    delivInfo.name = document.getElementById("nameinput").value;
    delivInfo.addr = document.getElementById("addrinput").value;
    delivInfo.city = document.getElementById("cityinput").value;
    delivInfo.email = document.getElementById("emailinput").value;
    delivInfo.phone = document.getElementById("phoneinput").value;
    delivSummary.textContent = "";
    for (prop in delivInfo) {
        var p = document.createElement("p");
        p.textContent = delivInfo[prop];
        delivSummary.appendChild(p);
    }
}

function processFood() {
    var prop;
    var crustOpt = document.getElementsByName("crust");
    var toppings = 0;
    var toppingBoxes = document.getElementsByName("toppings");
    var instr = document.getElementById("instructions");
    for (prop in foodInfo) { delete foodInfo[prop]; }
    if (crustOpt[0].checked) {
        foodInfo.crust = crustOpt[0].value;
    } else {
        foodInfo.crust = crustOpt[1].value;
    }
    foodInfo.size = document.getElementById("size").value;
    for (var i = 0; i < toppingBoxes.length; i++) {
        if (toppingBoxes[i].checked) {
            toppings++;
            foodInfo["topping" + toppings] = toppingBoxes[i].value;
        }
    }
    if (instr.value) { foodInfo.instructions = instr.value; }
    foodSummary.textContent = "";
    function addLine(label, value) {
        var p = document.createElement("p");
        var span = document.createElement("span");
        span.textContent = label;
        p.appendChild(span);
        p.appendChild(document.createTextNode(": " + value));
        foodSummary.appendChild(p);
    }
    addLine("Crust", foodInfo.crust);
    addLine("Size", foodInfo.size);
    addLine("Topping(s)", toppings ? "" : "None");
    var ul = document.createElement("ul");
    for (var i = 1; i < 6; i++) {
        if (foodInfo["topping" + i]) {
            var li = document.createElement("li");
            li.textContent = foodInfo["topping" + i];
            ul.appendChild(li);
        }
    }
    foodSummary.appendChild(ul);
    addLine("Instructions", foodInfo.instructions || "None");
    foodSummary.style.display = "block";
}

function previewOrder() {
    processDeliveryInfo();
    processFood();
    document.getElementById("summary").style.display = "block";
}
function createEventListener() {
    document.getElementById("previewBtn").addEventListener("click", previewOrder);
}
window.addEventListener("load", createEventListener);
