const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const amount = document.getElementById("amount");
const result = document.getElementById("result");

let rates = {};

fetch(" ")
.then(function(res){
    return res.json();
})
.then(function(data){
    rates = data.conversion_rates;

    for(let cur in rates){
        let opt1 = document.createElement("option");
        opt1.value = cur;
        opt1.innerHTML = cur;
        fromCurrency.appendChild(opt1);

        let opt2 = document.createElement("option");
        opt2.value = cur;
        opt2.innerHTML = cur;
        toCurrency.appendChild(opt2);
    }
    fromCurrency.value = "USD";
    toCurrency.value = "INR";
});

function convertCurrency(){
    let amt = amount.value;
    if(amt == ""){
        alert("Enter amount");
        return;
    }

    let from = fromCurrency.value;
    let to = toCurrency.value;

    let converted = (amt / rates[from]) * rates[to];
    result.innerHTML = amt + " " + from + " = " + converted.toFixed(2) + " " + to;
}