// kita gak harus deklarasi seberapa panjang array di javascript

let array_kosong = [];

let array_nama = ["Paul", "David", "Djukardi", 1, true];

console.log(array_nama);
console.log(array_kosong);

// array dimulai 0 
// simpan data di array setiap data akan menambah data di urutan terakhir (index)
let names = []

names.push("David");
names.push("Paul", "Djukardi");
names.push("joko", "gunawan", "amba");

console.table(names);
console.log(names);

// panjang index (len) kalau di js pakek length
console.log("\n" + names.length)

// cara dapetin data di index 
let nama_pertama = names[0];
let nama_terakhir = names[names.length - 1 ];

let gabungan_data = `\nhalo panjang index variabel names: ${names.length}
Index pertama: ${nama_pertama}
index terakhir: ${nama_terakhir}`;

console.log(gabungan_data);

// ubah data di index terakhir dan pertama 
names[0] = "Eko";
names[names.length - 1] = "Rusdi";

// reassigment (ganti data)
nama_pertama = names[0];
nama_terakhir = names[names.length - 1 ];

gabungan_data = `\nhalo panjang index variabel names: ${names.length}
Index pertama: ${nama_pertama}
index terakhir: ${nama_terakhir}`;

console.log(gabungan_data);

//hapus data ini hanya menghapus data gak menggeser data
const hapus_data_4 = delete names[3];
console.log(`\ndata ke 4 akan terhapus ${names}`); 
console.table(names);

// masukin lagi data baru index 3 gak akan keisi 
names.push("Prabowo");
console.table(names);

// isi ulang index 3
names[3] = "Jokowi";
console.table(names);

// kita bisa masukin array kedalam array (nested array)
names.push(["SBY", "Megawati", "Gusdus"]);
console.table(names);

// cara akses nested array
console.log(names[names.length - 1][0]);
console.log(names[names.length - 1][1]);
console.log(names[names.length - 1][2]);