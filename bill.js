// bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;

const share = (bill - leftover) / friends;

console.log("Total bill: " + bill);
console.log("Friends: " + friends);
console.log("Each friend pays: " + share);
console.log("Leftover: " + leftover);

console.log("Is the number of friends even? " + (friends % 2 === 0));

console.log("Can I afford my share? " + (wallet >= share && bill > 0));

console.log("Number('ten'): " + Number("ten"));
// NaN, because "ten" cannot be converted into a valid number.
