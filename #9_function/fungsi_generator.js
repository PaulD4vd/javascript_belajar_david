// function generator adalah function untuk membuat data generator
// generator adalah data yang bisa di iterasi seperti array

function* createNames() {
    yield "Eko"; // data pertama
    yield "kurniawan"; // data kedua
    yield "khannedy"; // data ketiga

}

console.log(createNames());
// generator gabisa di refrensikan dalam sebuah index

const names = createNames();
for (const nama of names){
    console.log(nama);
}

function* buatganjil(value) {
    for (let i = 1; i <= value; i++) {
        if (i % 2 !== 0) {
            yield i;
        }
    }
}
function* buatgenap(value) {
    for (let i = 1; i <= value; i++) {
        if (i % 2 === 0) {
            yield i;
        }
    }
}

const angka_ganjil = buatganjil(180);
for (const angka of angka_ganjil){
    console.log(angka);
}

const angka_genap = buatgenap(180);
for (const genap of angka_genap){
    console.log(`Angka genap ${genap}`);
}

// generator bersifat lazy 
// jika data belum kita ambil dari generator maka yield berikutnya tidak akan di eksekusi

// contoh 
function* buat_seratus(value){
    for (let i = 1; i <= value; i++){
        console.log(`Yield ${i}`);
        yield i;
    }
}

const seratus = buat_seratus(100);
// for (const seratus_angka of seratus) {
//     console.log(seratus_angka);
// }
console.log(seratus.next().value);
console.log(seratus.next().value);
console.log(seratus.next().value);
console.log(seratus.next().value);
console.log(seratus.next().value);
console.log(seratus.next().value);
console.log(seratus.next().value);
console.log("\n")
// output 
// Yield 99 diambil dulu baru next 
// 99
// Yield 100 
// 100

// eager (dibuat dulu baru di iterasi)
function* buat_limapuluh(value){
    let hasil = [];

    for (let i = 1; i <= value; i++){
        console.log(`Yield ${i}`);
        hasil.push(i);
        
    }

    return hasil;
}

const limapu = buat_limapuluh(50)

// for (const lima of limapu)
//     {    
//         console.log(lima);
// }

console.log(limapu.next().value);