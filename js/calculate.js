// =======================================
// SEERA COTTAGE
// calculate.js
// =======================================

// ----------------------
// Room Rates
// ----------------------

let roomRates = JSON.parse(localStorage.getItem("roomRates")) || {

    "1 Bed Room":1200,
    "2 Bed Room":1800,
    "4 Bed Room":3000,
    "Family Room":4000

};

// ----------------------
// =======================
// Invoice Number & Date
// =======================

const savedInvoice = JSON.parse(localStorage.getItem("invoiceData"));

if(savedInvoice){

    document.getElementById("invoiceNo").value = savedInvoice.invoiceNo;
    document.getElementById("invoiceDate").value = savedInvoice.invoiceDate;

}else{

    let invoiceNo = Number(localStorage.getItem("invoiceNo") || 1);

    document.getElementById("invoiceNo").value =
    "SC-" + invoiceNo.toString().padStart(4,"0");

    document.getElementById("invoiceDate").value =
    new Date().toISOString().split("T")[0];

}


// ----------------------
// Room Rent Auto Fill
// ----------------------

document.getElementById("roomType").addEventListener("change",function(){

    const type=this.value;

    document.getElementById("roomRent").value =
    roomRates[type] || "";

});

// ----------------------
// Rate Settings
// ----------------------

const modal=document.getElementById("rateModal");

document.getElementById("roomRateSettings").onclick=function(){

    modal.style.display="flex";

    document.getElementById("rate1").value=roomRates["Single Bed"];

    document.getElementById("rate2").value=roomRates["Double Bed"];


};

document.getElementById("closeRates").onclick=function(){

    modal.style.display="none";

};

document.getElementById("saveRates").onclick=function(){

    roomRates["Single Bed"]=
    Number(document.getElementById("rate1").value);

    roomRates["Double Bed"]=
    Number(document.getElementById("rate2").value);


    localStorage.setItem(
        "roomRates",
        JSON.stringify(roomRates)
    );

    modal.style.display="none";

    document.getElementById("roomType").dispatchEvent(
        new Event("change")
    );

};

// ----------------------
// NOW Buttons
// ----------------------

function setNow(dateId,timeId){

    const now=new Date();

    document.getElementById(dateId).value=
    now.toISOString().split("T")[0];

    document.getElementById(timeId).value=
    now.toTimeString().slice(0,5);

}

document.getElementById("checkinNow").onclick=function(){

    setNow("checkinDate","checkinTime");

};

document.getElementById("checkoutNow").onclick=function(){

    setNow("checkoutDate","checkoutTime");

};

// ----------------------
// Balance
// ----------------------

document.getElementById("balanceBtn").onclick=function(){

    const rent=
    Number(document.getElementById("roomRent").value);

    const advance=
    Number(document.getElementById("advance").value||0);

    document.getElementById("balance").value=
    rent-advance;

};

// ----------------------
// Total
// ----------------------

document.getElementById("totalBtn").onclick=function(){

    document.getElementById("total").value=
    Number(document.getElementById("roomRent").value);

};


// ===========================
// Restore Saved Invoice
// ===========================

if(savedInvoice){

    document.getElementById("invoiceType").value = savedInvoice.invoiceType;
    document.getElementById("customerName").value = savedInvoice.customerName;
    document.getElementById("whatsapp").value = savedInvoice.whatsapp;
    document.getElementById("roomNo").value = savedInvoice.roomNo;
    document.getElementById("roomType").value = savedInvoice.roomType;
    document.getElementById("roomRent").value = savedInvoice.roomRent;
    document.getElementById("checkinDate").value = savedInvoice.checkinDate;
    document.getElementById("checkinTime").value = savedInvoice.checkinTime;
    document.getElementById("checkoutDate").value = savedInvoice.checkoutDate;
    document.getElementById("checkoutTime").value = savedInvoice.checkoutTime;
    document.getElementById("advance").value = savedInvoice.advance;
    document.getElementById("balance").value = savedInvoice.balance;
    document.getElementById("total").value = savedInvoice.total;

}