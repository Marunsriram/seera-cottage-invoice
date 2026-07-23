// =======================================
// SEERA COTTAGE
// preview.js
// =======================================

const invoice = JSON.parse(localStorage.getItem("invoiceData"));

if (!invoice) {
    alert("No Invoice Data Found");
    window.location.href = "index.html";
}

// ------------------------------
// Customer Details
// ------------------------------

document.getElementById("pCustomer").textContent =
    invoice.customerName;

document.getElementById("pWhatsapp").textContent =
    invoice.whatsapp;

// ------------------------------
// Invoice Details
// ------------------------------

document.getElementById("pInvoiceNo").textContent =
    invoice.invoiceNo;

document.getElementById("pDate").textContent =
    invoice.invoiceDate;

document.getElementById("pType").textContent =
    invoice.invoiceType;

// ------------------------------
// Room Details
// ------------------------------

document.getElementById("pRoomNo").textContent =
    invoice.roomNo;

document.getElementById("pRoomType").textContent =
    invoice.roomType;

document.getElementById("pRent").textContent =
    "₹ " + Number(invoice.roomRent).toFixed(2);

// ------------------------------
// Check In
// ------------------------------

document.getElementById("pCheckIn").textContent =
    invoice.checkinDate + "  " + invoice.checkinTime;

// ------------------------------
// Check Out
// ------------------------------

const checkoutRow = document.getElementById("checkoutRow");

if (invoice.invoiceType === "Advance Receipt") {

    if (checkoutRow) {
        checkoutRow.style.display = "none";
    }

} else {

    if (checkoutRow) {
        checkoutRow.style.display = "flex";
    }

    document.getElementById("pCheckOut").textContent =
        invoice.checkoutDate + "  " + invoice.checkoutTime;

}

// ------------------------------
// Payment Details
// ------------------------------

document.getElementById("pAdvance").textContent =
    "₹ " + Number(invoice.advance).toFixed(2);

document.getElementById("pBalance").textContent =
    "₹ " + Number(invoice.balance).toFixed(2);

document.getElementById("pTotal").textContent =
    "₹ " + Number(invoice.total).toFixed(2);

// ------------------------------
// Stamp
// ------------------------------

const stamp = document.getElementById("previewStamp");

if (invoice.invoiceType === "Advance Receipt") {

    stamp.textContent = "ADVANCE";
    stamp.style.color = "#f59e0b";
    stamp.style.borderColor = "#f59e0b";

} else {

    stamp.textContent = "PAID";
    stamp.style.color = "#16a34a";
    stamp.style.borderColor = "#16a34a";

}

// ------------------------------
// Edit Button
// ------------------------------

document.getElementById("editBtn").addEventListener("click", function () {

    window.location.href = "index.html";

});