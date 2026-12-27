// object mirip dictionary akses nya menggunakan atribut atau proporties
// index nya jadi string

const orang = {}; // obj kosong 

orang["nama"] = "Paul David Djukardi";
orang["Alamat"] = "Indonesia";
orang["Umur"] = 19 

console.table(orang);

// hapus object 
delete orang["Umur"];
console.table(orang);

// membuat object dengan properties
const orang2 = {
    nama: "Budiman Harahap",
    alamat: "Sumater barat",
    umur: "30"
};

console.table(orang2)
console.log(orang2[0].nama)