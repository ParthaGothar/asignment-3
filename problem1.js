
function newPrice(currentPrice , discount ) {
    if (typeof currentPrice === 'number' && typeof discount === 'number' && discount >= 0 && discount <= 100){
        const discountedAmount = (currentPrice * discount) / 100;
        const newAmount = currentPrice - discountedAmount;
        return newAmount.toFixed(3);
    }
    else{
        return 'Invalid';
    }
}



const cost = newPrice(2000, [17.17]);

console.log(cost)