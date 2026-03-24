function login() {
    document.getElementById("loginPage").classList.add("hidden");
    document.getElementById("dashboard").classList.remove("hidden");
}

function showBooking() {
    document.getElementById("dashboard").classList.add("hidden");
    document.getElementById("booking").classList.remove("hidden");
}

function confirmBooking() {
    document.getElementById("booking").classList.add("hidden");
    document.getElementById("tracking").classList.remove("hidden");

    setTimeout(() => {
        document.getElementById("tracking").classList.add("hidden");
        document.getElementById("payment").classList.remove("hidden");
    }, 3000);
}

function completePayment() {
    alert("Payment Successful ✅");
    location.reload();
}