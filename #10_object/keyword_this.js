// kata kunci this adalah refrensi (=) ke objek milik siapa (menentukan kepemilikan)
// tiap lokasi kata kunci this berbeda beda refrensi pemilik nya
// contoh di global scope refrensi nya ke global obj pemiliknya di browser adalah windows (bukan windows OS)

// sering diakses di object method

console.log(this); // harus diakses di browser bisa pakek index.html

function sample () {
    console.log(this);

    const inner = () => console.log(this)

}

// kalau di object method

const person = {
    nama : "David",
    say_hello : function (nama) {
        console.log(this);
    }
}

person.say_hello("budi");

const person2 = {
    nama : "David",
    say_hello : function (value) {
        console.log(`Hello ${value} my name is ${this.nama}`);
    }
};

person.say_hello("budi");

// AKSES DI BROWSER