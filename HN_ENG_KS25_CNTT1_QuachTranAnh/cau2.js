let prices = [100, 200, 300, 400]
let total =0;
for (let i =0;i<prices.length;i++) {
    console.log(`${prices[i]} - Vị trí phần tử ${prices.indexOf()}`);
    
}
for(let i =0;i<prices.length;i++){
    if(prices[i]%2==0){
        total+=prices[i];
    }
}
console.log("Total: ",total );
