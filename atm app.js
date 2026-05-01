let balance = 10000000;
let correctPin = "1234";

function login() {
    let pin = document.getElementById("pin").value;
    let msg = document.getElementById("loginMsg");

    if (pin === correctPin) {
        document.getElementById("loginBox").classList.add("hidden");
        document.getElementById("atmBox").classList.remove("hidden");
    } else {
        msg.style.color = "red";
        msg.innerText = "Wrong PIN!";
    }
}


function updateBalance() {
    document.getElementById("balance").innerText = "Balance: Rs. " + balance;
}

function deposit() {
    let amount = parseInt(document.getElementById("amount").value);
    let msg = document.getElementById("message");

    if (isNaN(amount) || amount <= 0) {
        msg.style.color = "red";
        msg.innerText = "Enter valid amount!";
        return;
    }

    balance += amount;
    updateBalance();
    msg.style.color = "green";
    msg.innerText = "Deposit Successful ✅";
}

function withdraw() {
    let amount = parseInt(document.getElementById("amount").value);
    let msg = document.getElementById("message");

    if (isNaN(amount) || amount <= 0) {
        msg.style.color = "red";
        msg.innerText = "Enter valid amount!";
        return;
    }

    if (amount > balance) {
        msg.style.color = "red";
        msg.innerText = "Insufficient Balance ❌";
        return;
    }

    balance -= amount;
    updateBalance();
    msg.style.color = "green";
    msg.innerText = "Withdrawal Successful 💸";
}

function logout() {
    document.getElementById("atmBox").classList.add("hidden");
    document.getElementById("loginBox").classList.remove("hidden");
}

