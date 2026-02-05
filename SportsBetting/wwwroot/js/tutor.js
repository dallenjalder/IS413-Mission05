/*
    tutor.js
    This file handles the tutoring cost calculation.

    Requirements satisfied:
    - Uses jQuery
    - Uses selectors and event handlers
    - Validates user input
    - Performs calculation on the client side
*/

$(document).ready(function () {

    // Fixed hourly rate for tutoring
    let hourlyRate = 40;

    // Handle click event for the calculate button
    $("#calculateBtn").on("click", function () {

        // Retrieve the value entered by the user
        let hoursInput = $("#hours").val();
        let hours = Number(hoursInput);

        // Validation: must be a number greater than zero
        if (!hoursInput || Number.isNaN(hours) || hours <= 0) {
            $("#hoursError").removeClass("d-none");
            $("#total").val("");
            return;
        }

        // Hide error message when input is valid
        $("#hoursError").addClass("d-none");

        // Calculate total cost
        let totalCost = hours * hourlyRate;

        // Display formatted total
        $("#total").val(`$${totalCost.toFixed(2)}`);
    });

});