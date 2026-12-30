// class bisa diwariskan kayak prototype inheritance dan constructor
// menggunakan keyword extends

class pekerja {

    sapa(nama) {
        console.log(`Halo ${nama}, nama saya adalah ${this.nama}`);
    }
}

class manager extends pekerja{
   
}

const budi = new pekerja();
budi.nama = "Budi";
budi.sapa("Joko")

const eko = new manager();
eko.nama = "Eko";
eko.sapa("Joko");

console.log(budi);
console.log(eko);