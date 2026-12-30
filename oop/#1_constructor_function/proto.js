// saat membuat object di constructor akan disebut instance

// setiap kita membuat constructor makan akan otomatis dibuatkan prototype 

// saat kita membuat object instabce secara otomatis adalah turunan (pewaris) dari constructor prototype

// untuk mengakses prototype milik sebuah instance gunakan __proto__

function Person(nama_depan, nama_belakang) {
       this.nama_depan = nama_depan; 
       this.nama_belakang = nama_belakang;
       this.sayhello = (nama) => {
        console.info(`Halo ${nama}, nama saya adalah ${nama_depan}`)
       }
}

const eko = new Person("Eko", "Khannedy"); // instance
const paul = new Person("Paul", "David"); // kalau dibuka di browser ada __prototype__

// hanya untuk instance eko object paul gak akan berubah
// eko.sayBye = () => console.log("Good bye")

// bisa pakek prototype kalau mau kena dua duanya logikanya prototype adalah shared storage yang bagi setiap property dan methods ke seluruh instance
// kalau di di deklarasi di constructor new Person() akan selalu membuat function dari keyword this secara terus menerus
Person.prototype.sayBye = function() {
    console.log("Bye bye")
}

Person.prototype.lari = function() {
    console.log(`${this.nama_depan} lagi lari`)
}


console.log(eko);
console.log(paul);
console.log(Person.prototype);

/// output 
// Bye bye
// undefined lagi lari

eko.sayBye = function() {
    console.log("sampai jumpa"); // ini didahulukan soalnya milik instance bukan prototype
}

eko.sayBye();
eko.lari();

// sampai jumpa
// Eko lagi lari

// property inheritance

// kita bisa akses property di instance objecct 
// akan di cek adakah property atay tidak jika tidak akan di cek di proto 
// jika tidak ada lagi akan di cek di proto dan begitu terus sampai berakhir di object prototye ( di constructor )

// prototype selalu memiliki parent 
// kita bisa mewarisi protoype namun tidak direkomendasikan 