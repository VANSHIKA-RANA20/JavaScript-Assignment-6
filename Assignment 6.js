// Q1. Find the Smaller Angle

let h = 5;
let m = 30;

let angle = Math.abs((30 * h) - (5.5 * m));

if(angle > 180){
    angle = 360 - angle;
}

console.log(angle);


// Q2. Check Leap Year

let year = 2012;

if((year % 400 == 0) || (year % 4 == 0 && year % 100 != 0)){
    console.log("Leap Year");
}
else{
    console.log("Non Leap Year");
}


// Q3. Perfect Number Check

let N = 6;
let sum = 0;

for(let i = 1; i < N; i++){
    if(N % i == 0){
        sum = sum + i;
    }
}

if(sum == N){
    console.log("YES");
}
else{
    console.log("NO");
}


// Q4. Reverse a Number

let num = 2012;
let reverse = 0;

while(num > 0){
    let digit = num % 10;
    reverse = reverse * 10 + digit;
    num = Math.floor(num / 10);
}

console.log(reverse);


// Q5. Substring Check

let S1 = "Prepbuddy";
let S2 = "Hii this is Prepbuddy Prepbuddy";

if(S2.includes(S1)){
    console.log("YES");
}
else{
    console.log("NO");
}