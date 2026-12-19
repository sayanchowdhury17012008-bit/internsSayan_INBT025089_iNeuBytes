
const ticketForm = document.getElementById("ticketForm");

const subjectInput = document.getElementById("subject");
const bodyInput = document.getElementById("body");

const predictBtn = document.getElementById("predictBtn");

const loading = document.getElementById("loading");
const result = document.getElementById("result");
const errorBox = document.getElementById("error");

const queueElement = document.getElementById("queue");
const confidenceElement = document.getElementById("confidence");


ticketForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const subject = subjectInput.value.trim();
    const body = bodyInput.value.trim();

    result.classList.add("hidden");
    errorBox.classList.add("hidden");

    if (!subject && !body) {

        errorBox.textContent =
            "Please enter a subject or ticket description.";

        errorBox.classList.remove("hidden");

        return;
    }

    loading.classList.remove("hidden");

    predictBtn.disabled = true;

    try {

        const response = await fetch("/predict", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                subject: subject,
                body: body

            })

        });


        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Prediction failed.");
        }


        queueElement.textContent = data.queue;

        confidenceElement.textContent =
            data.confidence_percentage + "%";


        result.classList.remove("hidden");

    }

    catch (error) {

        errorBox.textContent = error.message;

        errorBox.classList.remove("hidden");

    }

    finally {

        loading.classList.add("hidden");

        predictBtn.disabled = false;

    }

});
