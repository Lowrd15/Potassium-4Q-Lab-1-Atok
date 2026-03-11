const QUERY = window.location.search;
const PARAMS = new URLSearchParams(QUERY);
const MILK = 67;
const BREAD = 67;
const EGGS = 67;

function processData() {
    let username = PARAMS.get("username");
    document.getElementById("greetings").innerText = `Hello, ${username}`;

    let milk = PARAMS.get("item1");
    let bread = PARAMS.get("item2");    
    let eggs = PARAMS.get("item3");
    let payment = PARAMS.get("payment")
    

    let totalCost = (milk*MILK)+(bread*BREAD)+(EGGS*eggs);
    document.getElementById("totalCost").innerText = `Your Total Cost is $${totalCost}`;

    let change = payment-((milk*MILK)+(bread*BREAD)+(EGGS*eggs));
    
    if (payment < totalCost) {
        document.getElementById("change").innerText = `You don't have enough money`;
    }else {
        document.getElementById("change").innerText = `Your change is $${change}`;
    }


}