const value1 = '1';
const value2 = 1;

const sum = value1 + value2

console.log(sum) //string + number jadinya 11 

// cara ubah tipe data
let value3 = '1';
let value4 = 1;

let sum2 = value3 + value4;

console.log("\n" + sum2);

value3 = parseInt('1'); // string to number
sum2 = value3 + value4;
 
console.log(sum2);

// ubah float ke int
console.log(parseInt("1.1"));
console.log(parseFloat("1.1"));
console.log(Number("1.1"));

const a = 1;
const b = 1;
const total = a.toString() + b.toString(); // ubah ke string

console.log(total);

// NaN kalau konversi tipe data menjadi tidak valid akan menjadi NaN (Not A Number)
let c = "salah";

d = parseInt(c);

console.log(d);

// operasi pada NaN
const first = Number("Salah");
const total_number = first + 100;

console.log(total_number);
let cek = isNaN(first);
console.log(cek);
console.log(isNaN(100));