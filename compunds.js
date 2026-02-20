function calculate() { 
    const principalInput = document.getElementById("principal");
    const rateInput = document.getElementById("rate");
    const yearsInput = document.getElementById("years");
    const totalAmount = document.querySelector(".total_amount");

    let principal = Number(principalInput.value);
    let rate = Number(rateInput.value) ;
    let years = Number(yearsInput.value);

    if (principal < 0 || isNaN(principal))
         principal = 0;
    if (rate < 0 || isNaN(rate)) 
        rate = 0;
    if (years < 0 || isNaN(years)) 
        years = 0;

    // Compound interest formula
    const result = principal * Math.pow(1 + rate, years);

    totalAmount.textContent = result.toLocaleString(undefined, {
        style: "currency",
        currency: "USD"
    });
}
