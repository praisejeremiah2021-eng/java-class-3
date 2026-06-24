// if  else if  else  Ternary operator ? : Logical operators &&, ||, !  for loop  while loop


let score = 75;


if (score < 50) {
  console.log("this is where score is < 50", true);
} else {
  console.log("this is where we know what score is", score);
}


let result = score > 50 ? "score is greater than 50" : "score is not less than 50";
console.log(result);


if (score < 20) {
  console.log("this is where score is < 20", true);
} else if (score < 60) {
  console.log("this is where score is < 60", true);
} else if (score < 70) {
  console.log("this is where score is < 70", true);
} else {
  console.log(score);
}


console.log(score);


if (score > 100 && score < 1) {
  console.log("invalid score");
}


if (score > 100 || score < 0) {
  console.log("invalid score");
}


if (!score) {
  console.log("please submit your score");
}


// using Logical operators to solve real problem


// our scores is btw 1-100, a >= 70, b >= 60, c >= 50, d >=40
let scores = 69;
// let scores = prompt("enter your score");


if (scores < 1 || scores > 100) {
  console.log("not in our score sheet");
} else if (scores >= 70) {
  console.log("A");
} else if (scores >= 60) {
  console.log("B");
} else if (scores >= 50) {
  console.log("C");
} else if (scores >= 40) {
  console.log("D");
} else {
  console.log("F");
}


let i = 0;
let b = 10;


let c = ["adewale", "wale", "sola", "apple", "bag", "soup", "ball"];
console.log(c);


for (let x = i; x < b; x++) {
  console.log("this is for when we r using numbers", x);
}
for (let x = i; x < c.length; x++) {
  console.log("this is when we r using length", x);
}


let x = 1;
while (x <= 10) {
  console.log(x);
  x++
}


