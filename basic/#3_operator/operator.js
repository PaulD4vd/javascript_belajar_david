// operaor aritmatika 

let hasil = 1 + 2;

console.log("1 + 2 = " + hasil);
let hasil_ori = hasil //pas infrensi

hasil = hasil - 1;
console.log(hasil_ori + " - 1 = " + hasil);
hasil_ori = hasil; //pas infrensi

hasil = hasil * 2;
console.log(hasil_ori + " x 2 = " + hasil);
hasil_ori = hasil; //pas infrensi

hasil = hasil / 2;
console.log(hasil_ori + " / 2 = " + hasil);
hasil_ori = hasil; //pas infrensi

hasil = hasil / 2;
console.log(hasil_ori + " / 2 = " + hasil);
hasil_ori = hasil; //pas infrensi

// assigment
console.log("\n"+ hasil);
hasil += 10;
console.log(hasil);
hasil -= 5;
console.log(hasil);
hasil *= 2;
console.log(hasil);
hasil /= 2;
console.log(hasil);

// opeartor unary 
hasil++;
console.log("\n" + hasil);
hasil--;
console.log(hasil);
hasil = -hasil;
console.log(hasil)

// operator perbandingan 
let hai = 5 == "5";
console.log("\n" + hai); // bandingin value saja tanpa tipe data

hai = 5 === "5";
console.log(hai); // bandingin value dan tipe data

hai = 5 > 10;
console.log(hai);

hai = 5 < 10;
console.log(hai);
