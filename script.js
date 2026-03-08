/* =========================
   DREAM BIKE SUPPORT PAGE
   Professional JavaScript
========================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =========================
       AMOUNT SELECTION
    ========================= */

    const amountButtons = document.querySelectorAll(".amount-btn")
    const selectedAmountText = document.getElementById("selectedAmount")
    const customAmountInput = document.getElementById("customAmount")

    let selectedAmount = 5

    amountButtons.forEach(button => {

        button.addEventListener("click", () => {

            amountButtons.forEach(b => b.classList.remove("active"))

            button.classList.add("active")

            selectedAmount = parseFloat(button.dataset.amount)

            customAmountInput.value = ""

            updateSelectedAmount()

        })

    })

    /* =========================
       CUSTOM AMOUNT
    ========================= */

    customAmountInput.addEventListener("input", () => {

        const value = parseFloat(customAmountInput.value)

        if (!isNaN(value) && value > 0) {

            amountButtons.forEach(b => b.classList.remove("active"))

            selectedAmount = value

            updateSelectedAmount()

        }

    })

    function updateSelectedAmount(){

        selectedAmountText.textContent = "$" + selectedAmount

    }

    /* =========================
       FAQ TOGGLE
    ========================= */

    const faqButtons = document.querySelectorAll(".faq-question")

    faqButtons.forEach(btn => {

        btn.addEventListener("click", () => {

            const answer = btn.nextElementSibling

            const icon = btn.querySelector(".faq-icon")

            if(answer.style.display === "block"){

                answer.style.display = "none"
                icon.textContent = "+"

            }else{

                answer.style.display = "block"
                icon.textContent = "-"

            }

        })

    })

    /* =========================
       PROGRESS BAR
    ========================= */

    const goal = 23000
    let collected = 0

    const progressFill = document.getElementById("progressFill")
    const progressPercent = document.getElementById("progressPercent")
    const currentAmount = document.getElementById("currentAmount")
    const footerCurrentAmount = document.getElementById("footerCurrentAmount")

    function updateProgress(){

        const percent = (collected / goal) * 100

        progressFill.style.width = percent + "%"

        progressPercent.textContent = percent.toFixed(1) + "%"

        currentAmount.textContent = "$" + collected

        footerCurrentAmount.textContent = "$" + collected

    }

    updateProgress()


    /* =========================
       PAYPAL PAYMENT
    ========================= */

    if(typeof paypal !== "undefined"){

        paypal.Buttons({

            style:{
                layout:"vertical",
                color:"gold",
                shape:"rect",
                label:"paypal"
            },

            createOrder:function(data, actions){

                return actions.order.create({

                    purchase_units:[{

                        amount:{
                            value:selectedAmount.toFixed(2)
                        },

                        description:"Support my dream bike journey"

                    }]

                })

            },

            onApprove:function(data, actions){

                return actions.order.capture().then(function(details){

                    alert("Thank you " + details.payer.name.given_name + " for supporting the dream!")

                    collected += selectedAmount

                    updateProgress()

                })

            },

            onError:function(err){

                console.error("PayPal Error:", err)

                alert("Payment error occurred.")

            }

        }).render("#paypal-button-container")

    }

})
