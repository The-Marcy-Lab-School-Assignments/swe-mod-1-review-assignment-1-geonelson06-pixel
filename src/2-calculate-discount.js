/* 
Analyze the following code. Identify the bug and fix it. Then, below, explain what the bug was using scope terminology.

<Your analysis goes here>
The bug was caused by a variable inside the function shadowing another variable (scope bug), causing wrong results.
*/
const calculateDiscount = (price) => {
  let discountRate;

  if (price > 100) {
    discountRate = 0.1;
  } else {
    discountRate = 0.05;
  }

  const discount = price * discountRate;
  return price - discount;
}

console.log(calculateDiscount(150)); // This should print 135
