// membuat method (fungsi) di class sebenarnya bisa dilakukan seperti nambah method di constructor
// namun cara kerjanya itu nambah method ke instance object 

class Person{
    constructor(nama) {
        this.nama = nama;
        // this.sapa = (nama) => {
        //     console.log(`Halo ${nama}, nama saya adalah ${this.nama}`)
        // }
    }

    sapa(nama) {
        console.log(`Halo ${nama}, my name is ${this.nama}`); //this.nama mengakses properti nama milik object kalau parameter biasa akses nama yang diberikan di function
    }


}

const budi = new Person("Budi");

console.log(budi);
console.log(budi.nama);

const eko = new Person("eko");

console.log(eko)
console.log(eko.nama);

budi.sapa("joko");