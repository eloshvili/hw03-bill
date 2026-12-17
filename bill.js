// bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;

// task 2:
const bill = Number(billText);

// task 3:
const leftover = bill % friends;
const eachshare = (bill - leftover) / friends;

console.log("ანგარიში:", bill);
console.log("მეგობრების რაოდენობა:", friends);
console.log("ნაშთი:", leftover);
console.log("თითოეული მეგობრის წილი:", eachshare);

// task 4:
const isEvenFriends = friends % 2 === 0;
console.log("მეგობრების რაოდენობა ლუწია:", isEvenFriends);

// task 5:
const leftoverCheck = leftover === 0;
console.log("ნაშთის შემოწმება:", leftoverCheck);

// task 6:
const payCheck = wallet >= bill && bill > 0;
console.log("თანხა საკმარისია:", payCheck);

// task 7: NaN-ს დააბრუნებს. "ten" არ არის რიცხვითი ჩანაწერი, Number("10") რომ იყოს OK მაგრამ ტექსტს რიცხვად ვერ გადააქცევს
console.log('Number("ten")', Number("ten"));