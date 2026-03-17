let num = prompt("Enter a number");
let result = Number(num) + 10;
console.log(result);

let a = Number(prompt("Enter first number"));
let b = Number(prompt("Enter second number"));
console.log(a + b);

let value = prompt("Enter any value");
console.log(Boolean(value));

let num1 = Number("123");
console.log(num1 * 5);

console.log(Number(true));
console.log(Number(false));

let text = prompt("Enter string");
console.log(Boolean(text));

let num2 = Number("100");
let num3 = Number("50");
console.log(num2 - num3);

console.log(Number(null));
console.log(Number(undefined));
console.log(Number(""));

console.log("10" + 20);

let num4 = Number("25");
console.log(num4 > 20);

let age = Number(prompt("Enter age"));
if (age >= 18) {
    console.log("Eligible to vote");
} else {
    console.log("Not eligible");
}

let num5 = Number(prompt("Enter number"));
if (num5 >= 0) {
    console.log("Positive");
} else {
    console.log("Negative");
}

let num6 = Number(prompt("Enter number"));
if (num6 % 2 === 0) {
    console.log("Even");
} else {
    console.log("Odd");
}

let a1 = Number(prompt("Enter first"));
let b1 = Number(prompt("Enter second"));
let c1 = Number(prompt("Enter third"));
if (a1 >= b1 && a1 >= c1) {
    console.log(a1);
} else if (b1 >= a1 && b1 >= c1) {
    console.log(b1);
} else {
    console.log(c1);
}

let temp = Number(prompt("Enter temperature"));
if (temp > 35) {
    console.log("Hot day");
} else if (temp < 20) {
    console.log("Cold day");
} else {
    console.log("Normal weather");
}

let mark = Number(prompt("Enter marks"));
if (mark >= 35) {
    console.log("Pass");
} else {
    console.log("Fail");
}

let user = prompt("Enter username");
let pass = prompt("Enter password");

if (user === "admin" && pass === "1234") {
    console.log("Login successful");
} else {
    console.log("Invalid login");
}

let year = Number(prompt("Enter year"));
if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
    console.log("Leap Year");
} else {
    console.log("Not Leap Year");
}

let time = Number(prompt("Enter hour"));
if (time < 12) {
    console.log("Morning");
} else if (time < 17) {
    console.log("Afternoon");
} else if (time < 20) {
    console.log("Evening");
} else {
    console.log("Night");
}

let salary = Number(prompt("Enter salary"));
if (salary >= 50000) {
    console.log("Tax:", salary * 0.20);
} else if (salary >= 30000) {
    console.log("Tax:", salary * 0.10);
} else {
    console.log("No tax");
}


for (let i1 = 1; i1 <= 10; i1++) {
    console.log(i1);
}

for (let i2 = 10; i2 >= 1; i2--) {
    console.log(i2);
}

for (let i3 = 1; i3 <= 50; i3++) {
    if (i3 % 2 === 0) {
        console.log(i3);
    }
}

for (let i4 = 1; i4 <= 50; i4++) {
    if (i4 % 2 !== 0) {
        console.log(i4);
    }
}

let table = Number(prompt("Enter number"));
for (let i5 = 1; i5 <= 10; i5++) {
    console.log(table * i5);
}

let sum = 0;
for (let i6 = 1; i6 <= 100; i6++) {
    sum += i6;
}
console.log(sum);

let n = Number(prompt("Enter number"));
let fact = 1;
for (let i7 = 1; i7 <= n; i7++) {
    fact *= i7;
}
console.log(fact);
let count = 0;

for (let i8 = 1; i8 <= 100; i8++) {
    if (i8 % 5 === 0) {
        count++;
    }
}

console.log(count);
for (let i9 = 1; i9 <= 10; i9++) {
    console.log(i9 * i9);
}

let num7 = 1234;
let reverse = 0;
while (num7 > 0) {
    let digit30 = num7 % 10;
    reverse = reverse * 10 + digit30;
    num7 = Math.floor(num7 / 10);
}
console.log(reverse);


let fruits = ["apple", "banana", "orange"];
for (let item of fruits) {
    console.log(item);
}

let arr1 = [1, 2, 3, 4, 5];
console.log(arr1.length);

let arr2 = [5, 9, 2, 15, 6];
console.log(Math.max(...arr2));

let arr3 = [1, 2, 3, 4];
let sum1 = 0;
for (let n of arr3) {
    sum1 += n;
}
console.log(sum1);

let arr4 = [2, 5, 8, 11, 20];
for (let n of arr4) {
    if (n % 2 === 0) {
        console.log(n);
    }
}

let person = {
    name: "John",
    age: 25,
    city: "Chennai"
};
for (let key in person) {
    console.log(key, person[key]);
}

let obj = {
    name: "John",
    age: 25,
    city: "Chennai"
};
console.log(Object.keys(obj).length);

let emp = {
    name: "Raj",
    age: 30
};
console.log("salary" in emp);

let person1 = {
    name: "John",
    age: 25,
    city: "Chennai"
};
for (let key1 in person1) {
    console.log(person[key1]);
}

let employee = {
    name: "Arun",
    id: 101,
    department: "IT",
    salary: 50000
};
console.log(employee);