// =======================================
// SEERA COTTAGE
// Professional Invoice PDF
// =======================================

document.getElementById("generateSend").addEventListener("click", function () {

    const invoice = JSON.parse(localStorage.getItem("invoiceData"));

    if (!invoice) {

        alert("Invoice data not found.");

        return;

    }

    const { jsPDF } = window.jspdf;

    const pdf = new jsPDF("p", "mm", "a4");

    // A4 Width = 210mm
    const pageWidth = 210;

    // ==========================
    // HEADER
    // ==========================

    pdf.setFillColor(13,59,102);

    pdf.rect(0,0,pageWidth,28,"F");

    pdf.setTextColor(255,255,255);

    pdf.setFont("helvetica","bold");

    pdf.setFontSize(22);

    pdf.text("SEERA COTTAGE",105,12,{align:"center"});

    pdf.setFontSize(10);

    pdf.text("Old Police Lane Street, Rameswaram",105,19,{align:"center"});

    pdf.text("+91 9994939876",105,24,{align:"center"});

    pdf.setTextColor(0,0,0);

    pdf.setFontSize(18);

    pdf.text("INVOICE",105,40,{align:"center"});

    // ==========================
// Invoice Information
// ==========================

pdf.setDrawColor(180);

pdf.roundedRect(15,48,180,24,2,2);

pdf.setFontSize(11);
pdf.setFont("helvetica","bold");

pdf.text("Invoice No :",20,57);
pdf.text("Invoice Date :",20,66);

pdf.setFont("helvetica","normal");

pdf.text(invoice.invoiceNo,60,57);
pdf.text(invoice.invoiceDate,60,66);

pdf.setFont("helvetica","bold");

pdf.text("Invoice Type :",120,57);

pdf.setFont("helvetica","normal");

pdf.text(invoice.invoiceType,155,57);

// ==========================
// Customer Details
// ==========================

pdf.setFillColor(240,240,240);
pdf.rect(15,80,180,10,"F");

pdf.setFont("helvetica","bold");
pdf.setFontSize(13);

pdf.text("CUSTOMER DETAILS",20,87);

pdf.setDrawColor(220);

pdf.roundedRect(15,90,180,28,2,2);

pdf.setFontSize(11);

pdf.setFont("helvetica","bold");

pdf.text("Customer Name",20,100);
pdf.text("WhatsApp",20,110);

pdf.setFont("helvetica","normal");

pdf.text(invoice.customerName,70,100);
pdf.text(invoice.whatsapp,70,110);

// ==========================
// Stay Details
// ==========================

pdf.setFillColor(240,240,240);
pdf.rect(15,125,180,10,"F");

pdf.setFont("helvetica","bold");
pdf.setFontSize(13);

pdf.text("STAY DETAILS",20,132);

pdf.roundedRect(15,135,180,55,2,2);

pdf.setFontSize(11);

pdf.setFont("helvetica","bold");

pdf.text("Room Number",20,145);
pdf.text("Room Type",20,155);
pdf.text("Room Rent",20,165);
pdf.text("Check In",20,175);
pdf.text("Check Out",20,185);

pdf.setFont("helvetica","normal");

pdf.text(invoice.roomNo,70,145);
pdf.text(invoice.roomType,70,155);
pdf.text("Rs. " + invoice.roomRent,70,165);
pdf.text(invoice.checkinDate + " " + invoice.checkinTime,70,175);
pdf.text(invoice.checkoutDate + " " + invoice.checkoutTime,70,185);

// ==========================
// Payment Details
// ==========================

pdf.setFillColor(240,240,240);
pdf.rect(15,198,180,10,"F");

pdf.setFont("helvetica","bold");
pdf.setFontSize(13);

pdf.text("PAYMENT DETAILS",20,205);

pdf.roundedRect(15,208,180,35,2,2);

pdf.setFontSize(11);

pdf.setFont("helvetica","bold");

pdf.text("Advance",20,220);
pdf.text("Balance",20,230);
pdf.text("Total",20,240);

pdf.setFont("helvetica","normal");

pdf.text("Rs " + invoice.advance,70,220);
pdf.text("Rs " + invoice.balance,70,230);

pdf.setFont("helvetica","bold");
pdf.setFontSize(14);

pdf.text("Rs " + invoice.total,70,240);

// ==========================
// PAID SEAL
// ==========================

pdf.setDrawColor(22,163,74);
pdf.setTextColor(22,163,74);

pdf.setLineWidth(1);

pdf.circle(160,230,18);

pdf.setFont("helvetica","bold");
pdf.setFontSize(18);

pdf.text("PAID",160,232,{align:"center"});

pdf.setTextColor(0,0,0);

// ==========================
// Signature
// ==========================

pdf.setDrawColor(150);

pdf.line(130,265,190,265);

pdf.setFontSize(11);

pdf.text("Authorized Signature",145,272);

// ==========================
// Footer
// ==========================

pdf.setFillColor(13,59,102);

pdf.rect(0,285,210,12,"F");

pdf.setTextColor(255,255,255);

pdf.setFontSize(10);

pdf.text(
"Thank you for choosing SEERA COTTAGE - Visit Again",
105,
292,
{align:"center"}
);

pdf.setTextColor(0,0,0);

// ==========================
// Save PDF
// ==========================

pdf.save(invoice.invoiceNo + ".pdf");

// ==========================
// Next Invoice Number
// ==========================

let nextInvoice = Number(localStorage.getItem("invoiceNo") || 1);

nextInvoice++;

localStorage.setItem("invoiceNo", nextInvoice);

// ==========================
// Open WhatsApp
// ==========================

const phone = "91" + invoice.whatsapp;

const message =
`Hello ${invoice.customerName},

Thank you for choosing Seera Cottage.

Your invoice has been generated successfully.

Regards,
SEERA COTTAGE`;

window.open(
`https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
"_blank"
);

// ==========================
// Clear Current Invoice
// ==========================

localStorage.removeItem("invoiceData");

});