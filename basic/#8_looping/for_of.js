// for of digunakan untuk mengambil value dalam sebuah property atau index (Array/String) tapi gabisa di object



const names = ["Eko", "Kurniawan", "Khannedy"];

for (const nama of names) {
    console.log(nama)
}

let jumlah_karakter = 0;
let nama_str = "Paul David Djukardi";

for (const karakter of nama_str){

    console.log(karakter);

    jumlah_karakter += 1
}
console.log(jumlah_karakter);
console.log(total_karakter);