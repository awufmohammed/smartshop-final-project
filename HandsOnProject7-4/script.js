// Hands-on Project 7-4
// Mohammed Awuf
// December 2, 2026
"use strict";
var delivInfo = {};
var delivSummary = document.getElementById("deliverTo");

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

function previewOrder() {
    processDeliveryInfo();
    document.getElementById("summary").style.display = "block";
}
function createEventListener() {
    document.getElementById("previewBtn").addEventListener("click", previewOrder);
}
window.addEventListener("load", createEventListener);
