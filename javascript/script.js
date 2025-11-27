$(document).ready(function () {
    const form = $("form");
    const button = $("#genButton");

    $.validator.addMethod("greaterThan", function (value, element, param) {
        const other = $(param).val();

        if (value === "" || other === "") return false;

        return parseFloat(value) > parseFloat(other);
    }, "Must be greater than the minimum value");

    form.validate({
    rules: {
        mcv: { 
            required: true, 
            number: true,
            range: [-50, 50]
        },
        xcv: { 
            required: true, 
            number: true, 
            greaterThan: "#mcv",
            range: [-50, 50]
        },
        mrv: { 
            required: true, 
            number: true,
            range: [-50, 50]
        },
        xrv: { 
            required: true, 
            number: true, 
            greaterThan: "#mrv",
            range: [-50, 50]
        }
    },

    messages: {
        mcv: {
            required: "<br>Enter a number",
            number: "<br>Enter a number",
            range: "<br>Number must be between -50 and 50"
        },
        xcv: {
            required: "<br>Enter a number",
            number: "<br>Enter a number",
            greaterThan: "<br>Max column must be greater than min column",
            range: "<br>Number must be between -50 and 50"
        },
        mrv: {
            required: "<br>Enter a number",
            number: "<br>Enter a number",
            range: "<br>Number must be between -50 and 50"
        },
        xrv: {
            required: "<br>Enter a number",
            number: "<br>Enter a number",
            greaterThan: "<br>Max row must be greater than min row",
            range: "<br>Number must be between -50 and 50"
        }
    }
});

    $("#mcv, #xcv, #mrv, #xrv").on("input", function () {
        button.prop("disabled", !form.valid());
    });

    button.prop("disabled", true);

    $("#tabs").tabs();

    let tabCounter = 1;

    form.on("submit", function(e) {
        e.preventDefault();
        if (!form.valid()) return;

        const mcv = parseInt($("#mcv").val());
        const xcv = parseInt($("#xcv").val());
        const mrv = parseInt($("#mrv").val());
        const xrv = parseInt($("#xrv").val());

        const multtable = $("<table>").attr("id", "multTable");
        const multtablebody = $("<tbody>");

        const numrows = xrv - mrv + 2;
        const numcols = xcv - mcv + 2;

        for (let i = 0; i < numrows; i++) {
            const row = $("<tr>");
            
            for (let j = 0; j < numcols; j++) {
                const cell = $("<td>");
                const rowVal = mrv + i - 1;
                const colVal = mcv + j - 1;
                const prod = rowVal * colVal;

                if (i === 0 && j === 0) {
                    cell.text("");
                } else if (i === 0) {
                    cell.text(colVal);
                } else if (j === 0) {
                    cell.text(rowVal);
                } else {
                    cell.text(prod);
                }

                row.append(cell);
            }
            multtablebody.append(row);
        }

        multtable.append(multtablebody);
        
        
        const tabId = "tab-" + tabCounter;
        const tabTitle = `Table ${mcv}, ${xcv}, ${mrv}, ${xcv}`;

        $("#tab-list").append(`
            <li id="tab-header-${tabCounter}">
            <input type="checkbox" class="tab-select" data-tab="${tabCounter}">
            <a href="#${tabId}">${tabTitle}</a>
            <span class="close-tab" data-tab="${tabCounter}" style="cursor:pointer;"> x</span>
            </li>
        `);

        $("#tabs").append(`<div id="${tabId}"></div>`);
        $("#" + tabId).append(multtable);
        $("#tabs").tabs("refresh");
        $("#tabs").tabs("option", "active", $("#tab-list li").length - 1);

        tabCounter++;
    });

    $(document).on("click", ".close-tab", function() {
        const tabId = $(this).data("tab");
        $("#tab-" + tabId).remove();
        $("#tab-header-" + tabId).remove();
        $("#tabs").tabs("refresh");
    });

    $("#close-selected-tabs").click(function() {
        $(".tab-select:checked").each(function() {
            const tabId = $(this).data("tab");
            $("#tab-" + tabId).remove();
            $("#tab-header-" + tabId).remove();
        });
        $("#tabs").tabs("refresh");
    });

    function setupSlider(inputId, sliderId) {
    const min = -50;
    const max = 50;

    $("#" + sliderId).slider({
        min: min,
        max: max,
        value: $("#" + inputId).val() || 0,
        slide: function(event, ui) {
            $("#" + inputId).val(ui.value);
            button.prop("disabled", !form.valid());
        }
    });

    $("#" + inputId).on("input", function() {
    let val = parseInt($(this).val());
    if (!isNaN(val)) {
        $("#" + sliderId).slider("value", val);
    }
    button.prop("disabled", !form.valid());
});
}

setupSlider("mcv", "mcv-slider");
setupSlider("xcv", "xcv-slider");
setupSlider("mrv", "mrv-slider");
setupSlider("xrv", "xrv-slider");


});