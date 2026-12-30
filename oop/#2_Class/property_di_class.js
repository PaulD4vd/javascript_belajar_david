// sama kayak di constructor didalam class pun kita bisa nambahin property
// karena hasil akhir sebuah object jadi menambah property di class bisa juga digunakan di instance object

class Pekerjaan {
    constructor(kerja, nama_depan, nama_belakang) {
        this.kerja = kerja;
        this.nama_depan = nama_depan;
        this.nama_belakang = nama_belakang;
    }
}

const eko = new Pekerjaan("Kuli", "Eko", "Khannedy");
console.log(eko.kerja)

eko.kerja = "tukang"
console.log(eko)
console.log(eko.nama_depan);