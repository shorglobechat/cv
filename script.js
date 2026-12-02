const downloadButton = document.getElementById("downloadPdf");

downloadButton.addEventListener("click", function () {

    // Open the browser's print dialog.
    // Choose "Save as PDF" to create the ATS-friendly PDF.

    window.print();

});