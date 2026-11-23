const prompt = require("prompt-sync")();

/*Task 1: Looping a triangle

let triangle = ""
let row = 1
while (row <= 7) {

for (let column = row; column <= row; column ++){

triangle = triangle + "#";

}

console.log (triangle);

row ++;

}




Task 2:


for (let counter = 1; counter <= 100; counter++) {

if (counter % 3 == 0 && counter % 5 != 0) {
console.log("Fizz");
} else if(counter % 5 == 0 && counter % 3 != 0) {
console.log("Buzz");
//}else if (counter % 3 == 0 && counter % 5 == 0) {
//console.log("FizzBuzz");
}else {
console.log(counter);
}

}




Task 3:
*/

let size = Number(prompt("Enter a grid size: "));

let counter = 1

while (counter <= size){

let chessBoard = ""

for (let gird = 1; gird <= size; gird+=2){

if (counter % 2 != 0){


chessBoard = chessBoard + " #";
 
} 


else {

chessBoard = chessBoard + "# ";

}


} 

console.log (chessBoard);

counter ++

}
