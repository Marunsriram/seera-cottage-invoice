// ===============================
// SEERA COTTAGE INVOICE
// app.js
// ===============================

// Run when page loads
window.onload = function () {

   
    setTodayDate();

};

// ----------------------------
// Invoice Number
// ----------------------------

function generateInvoiceNumber(){

    let invoice = localStorage.getItem("invoiceNo") || 1;

    document.getElementById("invoiceNo").value =
    "SC-" + parseInt(invoice).toString().padStart(4,"0");

}

// ----------------------------
// Today's Date
// ----------------------------

function setTodayDate() {

    const today = new Date();

    const yyyy = today.getFullYear();

    const mm = String(today.getMonth() + 1).padStart(2, "0");

    const dd = String(today.getDate()).padStart(2, "0");

    document.getElementById("invoiceDate").value =
        `${yyyy}-${mm}-${dd}`;

}

// ----------------------------
// Current Time Function
// ----------------------------

function getCurrentTime() {

    const now = new Date();

    let h = String(now.getHours()).padStart(2, "0");

    let m = String(now.getMinutes()).padStart(2, "0");

    return h + ":" + m;

}

// ----------------------------
// NOW Button
// ----------------------------

document
.getElementById("checkinNow")
.addEventListener("click", function(){

    document.getElementById("checkinTime").value =
    getCurrentTime();

});

document
.getElementById("checkoutNow")
.addEventListener("click", function(){

    document.getElementById("checkoutTime").value =
    getCurrentTime();

});

// ----------------------------
// Invoice Type
// ----------------------------



document
.getElementById("confirmBtn")
.addEventListener("click", function () {

    const data = {

        invoiceNo:
            document.getElementById("invoiceNo").value,

        invoiceDate:
            document.getElementById("invoiceDate").value,

        invoiceType:
            document.getElementById("invoiceType").value,

        customerName:
            document.getElementById("customerName").value,

        whatsapp:
            document.getElementById("whatsapp").value,

        roomNo:
            document.getElementById("roomNo").value,

        roomType:
            document.getElementById("roomType").value,

        roomRent:
            document.getElementById("roomRent").value,

        checkinDate:
            document.getElementById("checkinDate").value,

        checkinTime:
            document.getElementById("checkinTime").value,

        checkoutDate:
            document.getElementById("checkoutDate").value,

        checkoutTime:
            document.getElementById("checkoutTime").value,

        advance:
            document.getElementById("advance").value,

        balance:
            document.getElementById("balance").value,

        total:
            document.getElementById("total").value

    };if(!validateForm()){
    return;
}

    sessionStorage.setItem(
        "invoiceData",
        JSON.stringify(data)
    );

    window.location = "preview.html";

});

/*
if ("serviceWorker" in navigator) {

    window.addEventListener("load", () => {

        navigator.serviceWorker.register("service-worker.js")

        .then(() => {

            console.log("Service Worker Registered");

        })

        .catch(error => {

            console.log(error);

        });

    });

}
*/
window.addEventListener("load",()=>{

const saved =
JSON.parse(sessionStorage.getItem("invoiceData"));

if(!saved) return;

document.getElementById("invoiceNo").value=saved.invoiceNo;
document.getElementById("invoiceDate").value=saved.invoiceDate;
document.getElementById("invoiceType").value=saved.invoiceType;
document.getElementById("customerName").value=saved.customerName;
document.getElementById("whatsapp").value=saved.whatsapp;
document.getElementById("roomNo").value=saved.roomNo;
document.getElementById("roomType").value=saved.roomType;
document.getElementById("roomRent").value=saved.roomRent;
document.getElementById("checkinDate").value=saved.checkinDate;
document.getElementById("checkinTime").value=saved.checkinTime;
document.getElementById("checkoutDate").value=saved.checkoutDate;
document.getElementById("checkoutTime").value=saved.checkoutTime;
document.getElementById("advance").value=saved.advance;
document.getElementById("balance").value=saved.balance;
document.getElementById("total").value=saved.total;

});

// Default Room Rates
const defaultRates = {
    "1 Bed Room": 1200,
    "2 Bed Room": 1800,
    "4 Bed Room": 3000,
    "Family Room": 4000
};



function setCurrentDateTime(dateId, timeId){

    const now = new Date();

    document.getElementById(dateId).value =
        now.toISOString().split("T")[0];

    document.getElementById(timeId).value =
        now.toTimeString().slice(0,5);

}

document.getElementById("checkinNow").onclick = () => {
    setCurrentDateTime("checkinDate","checkinTime");
};

document.getElementById("checkoutNow").onclick = () => {
    setCurrentDateTime("checkoutDate","checkoutTime");
};