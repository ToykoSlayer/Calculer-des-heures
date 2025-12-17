$(function() {

        var countOne = 1;
        var countTwo = 1;

    $("form input[type='button']").click(function() {
        var count = 0;
        var form = $(this).parent()[0];
        if (form.id == "form-one") {
            count = ++countOne;
        } else if (form.id == "form-two") {
            count = ++countTwo;
        } else {
            console.log("Form not found");
            return;
        }

        var id = document.createElement("input");
        
        id.setAttribute("type", "text");
        id.setAttribute("name", "number" + count);
        id.setAttribute("id", "number" + count);
        id.setAttribute("class", "number");
        
        form.appendChild(id);

    });


    document.getElementById("sendBtn").addEventListener("click", function() {
        var work = 0;
        var halt = 0;

        $("form").each(function() {
            var form = $(this)[0];
            if (form.id == "form-one") {
                var array = form.getElementsByClassName("number");
                work = calcMinute(array);

            } else if (form.id == "form-two") {
                var array = form.getElementsByClassName("number");
                halt = calcMinute(array);
            } else {
                console.log("Form not found on sendBtn");
                return;
            }
        });
        var total = work - halt;
        var hours = Math.floor(total / 60);
        var minutes = total % 60;
        
        $("#result").text("Temps total travailler: " + hours + " Heures et " + minutes + " minutes.");
    });

    function calcMinute(array) {
        allHours = 0;
        allMinutes = 0;

        for(const e of array){
            if(e.value.includes(",") || e.value.includes(".")){
                e.value = e.value.replace(",", ".");
                newval = e.value.split(".");
                h = newval[0];
                m = newval[1];
                allHours += parseInt(h);
                allMinutes += parseInt(m);
            }
        }

        allMinutes += Math.floor(allHours * 60);

        return allMinutes;
    } 

});

