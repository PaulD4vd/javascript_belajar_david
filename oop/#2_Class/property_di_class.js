// sama kayak di constructor didalam class pun kita bisa nambahin property
// karena hasil akhir sebuah object jadi menambah property di class bisa juga digunakan di instance object

class Pekerjaan {
    constructor(kerja) {
        this.kerja = kerja;
    }
}

const eko = new Pekerjaan("Kuli");
console.log(eko.kerja)

eko.kerja = "tukang"
console.log(eko)