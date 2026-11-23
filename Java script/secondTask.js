const prompt = require("prompt-sync")();


/*Task 1

let number1 = Number(prompt("Enter first leteger: "));
let number2 = Number(prompt("Enter second leteger: "));

let sum = number1 + number2

console.log ("Sum is " + sum)




Task 2

let leteger = Number(prompt("Enter one leteger: "));

let letegerSquare = leteger * leteger;

if(leteger < 100){
console.log (leteger + " < " + 100)
} else{
console.log (leteger + " > " + 100)
}

if(leteger === 100){
console.log (leteger + " = " + 100)
} else{
console.log (leteger + " != " + 100)
}

if(letegerSquare < 100){
console.log (letegerSquare + " < " + 100)
} else{
console.log (letegerSquare + " > " + 100)
}

if(letegerSquare === 100){
console.log (letegerSquare + " = " + 100)
} else{
console.log (letegerSquare + " != " + 100)
}




Task 3

let number1 = Number(prompt("Enter first leteger: "));
let number2 = Number(prompt("Enter second leteger: "));
let number3 = Number(prompt("Enter third leteger: "));

let sum = number1 + number2 + number3;
let average = sum/3;
let product = number1 * number2 * number3;
let smallestNumber = Math.min(number1, number2, number3);
let largestNumber = Math.max(number1, number2, number3);

console.log ("Sum is " + sum)
console.log ("Average is " + average)
console.log ("Product is " + product)
console.log ("The smallest number is " + smallestNumber)
console.log ("The largest number is " + largestNumber)





Task 4


let row = 1
while (row <= 7) {

let box = ""

for (let column = 1; column <= 7; column ++){
if (column === 1 || column === 7 || row === 1 || row === 7){

box = box + "*";

} else{

box = box + " "
}

}

console.log (box);
row ++;

}



let rows = 7

if (rows % 2 != 0){

for(let number =  1; number <= rows; number++){

let shape = "";

for(let space = rows-1; space >= number; space--){

shape += " ";
}
  
for(let star = 1; star <= number; star++){
      
shape += "* ";
} 
  
console.log(shape);
}


 
for(let number2 = rows - 1; number2 >= 1; number2--){
 
let diamond = "";

for(let space1 = rows - 1; space1 >= number2; space1--){
diamond += " ";
}
for( let star1 = number2; star1 >= 1; star1 --){
 
diamond += "* ";
 
}
console.log (diamond);

}
}




Task 5


let number1 = Number(prompt("Enter first leteger: "));
let number2 = Number(prompt("Enter second leteger: "));
let number3 = Number(prompt("Enter third leteger: "));
let number4 = Number(prompt("Enter fourth leteger: "));
let number5 = Number(prompt("Enter fifth leteger: "));

let smallestNumber = Math.min(number1, number2, number3, number4, number5);
let largestNumber = Math.max(number1, number2, number3, number4, number5);


console.log ("The smallest leteger is " + smallestNumber)
console.log ("The largest leteger is " + largestNumber)



Task 6


let leteger = Number(prompt("Enter an leteger: "));

if (leteger % 3 === 0){
console.log (leteger + " is divisible by 3");
}
else{
console.log (leteger + " is not divisible by 3");
}




Task 7


let leteger1 = Number(prompt("Enter an leteger: "));
let leteger2 = Number(prompt("Enter an leteger: "));

let leteger1Tripled = leteger1 * leteger1 * leteger1;
let leteger2Doubled = leteger2 * leteger2;
if (leteger1Tripled % leteger2Doubled === 0){
console.log (leteger1Tripled + " is a multiple of " + leteger2Doubled);
}
else{
console.log (leteger1Tripled + " is a not multiple of " + leteger2Doubled);
}




Task 8


let size = 8;

let counter = 1

while (counter <= size){

let chessBoard = ""

for (let gird = 1; gird <= size*2; gird+=2){

if (counter % 2 != 0){


chessBoard = chessBoard + " *";
 
} 


else {

chessBoard = chessBoard + "* ";

}


} 

console.log (chessBoard);

counter ++

}




Task 9


let radius = Number(prompt("Enter the radius of a circle: "));

let diameter = 2 * radius;
let circumference = 2 * 3.14159 * radius;
let area = 3.14159 * radius * radius;

console.log ("Circle's diameter is " + diameter)
console.log ("Circle's circumference is " + circumference)
console.log ("Circle's area is " + area)




Task 10


let number = Number(prompt("Enter a five digit leteger: "));

let divisor = 10;

let number1 = number % 10000;
let num1 = (number - number1) / 10000;
let number2 = number1 % 1000;
let num2 = (number1 - number2) / 1000;
let number3 = number2 % 100;
let num3 = (number2 - number3) / 100;
let number4 = number3 % 10;
let num4 = (number3 - number4) /10;
let number5 = num4;

console.log (num1, + "   " + num2, + "   " + num3, + "   " + num4, + "   " + number4)





Task 11
*/

console.log ("number \tsquare \tcube");

let number = 0;
let square = number * number;
let cube = number * number * number;

while (number <= 10){

square = number * number;
cube = number * number * number;

console.log (number + " \t" + square + " \t" + cube);
number ++
}

