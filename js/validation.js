// =======================================
// SEERA COTTAGE
// validation.js
// =======================================

document.getElementById("confirmBtn").addEventListener("click", function () {

    const invoiceType = document.getElementById("invoiceType").value;
    const customerName = document.getElementById("customerName").value.trim();
    const whatsapp = document.getElementById("whatsapp").value.trim();
    const roomNo = document.getElementById("roomNo").value;
    const roomType = document.getElementById("roomType").value;
    const roomRent = document.getElementById("roomRent").value;
    const checkinDate = document.getElementById("checkinDate").value;
    const checkinTime = document.getElementById("checkinTime").value;
    const checkoutDate = document.getElementById("checkoutDate").value;
    const checkoutTime = document.getElementById("checkoutTime").value;
    const advance = document.getElementById("advance").value || 0;
    const balance = document.getElementById("balance").value || 0;
    const total = document.getElementById("total").value || 0;
    const invoiceNo = document.getElementById("invoiceNo").value;
    const invoiceDate = document.getElementById("invoiceDate").value;

    // -----------------------------
    // Validation
    // -----------------------------

    if (invoiceType === "") {
        alert("Select Invoice Type");
        return;
    }

    if (customerName === "") {
        alert("Enter Customer Name");
        return;
    }

    if (!/^[0-9]{10}$/.test(whatsapp)) {
        alert("Enter a valid 10-digit WhatsApp Number");
        return;
    }

    if (roomNo === "") {
        alert("Select Room Number");
        return;
    }

    if (roomType === "") {
        alert("Select Room Type");
        return;
    }

    if (roomRent === "" || Number(roomRent) <= 0) {
        alert("Room Rent is missing");
        return;
    }

    if (checkinDate === "" || checkinTime === "") {
        alert("Select Check-In Date & Time");
        return;
    }

    if (invoiceType === "Final Invoice") {

        if (checkoutDate === "" || checkoutTime === "") {

            alert("Select Check-Out Date & Time");

            return;

        }

    }

    // -----------------------------
    // Save Invoice
    // -----------------------------

    const invoiceData = {

        invoiceNo,
        invoiceDate,
        invoiceType,
        customerName,
        whatsapp,
        roomNo,
        roomType,
        roomRent,
        checkinDate,
        checkinTime,
        checkoutDate,
        checkoutTime,
        advance,
        balance,
        total

    };

    localStorage.setItem(
        "invoiceData",
        JSON.stringify(invoiceData)
    );

    // -----------------------------


    // -----------------------------
    // Open Preview
    // -----------------------------

    window.location.href = "preview.html";

});