// for in digunakan untuk melakukan integrasi objek dan properti

const person = {
    nama_pertama : "Paul",
    nama_kedua : "David",
    nama_ketiga : "Djukardi"
}

for (const properti in person) {
    console.log(`${properti} : ${person[properti]}`);
}

const nama = ["Paul", "David", "Djukardi"];
for (const i in nama) {
    console.log(nama[i]);
    console.log(i);
}

let total = 0;
for (let j = 0; j < nama.length; j++) {
    console.log(nama[j]+"\n");
    
    total += 1;
    console.log(total);
}