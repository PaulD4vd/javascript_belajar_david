// getter adalah kemampuan function untuk mengambil data dan setter adalah kemampuan function untuk mengambil data 
// di sebuah property object 
// dengan getter dan setter kita bisa melakukan hal apapun dalam function (SEBELUM PROPERTY DIAKSES !!)

const person = {
    nama_depan: "Paul",
    nama_belakang: "David",
    get fullname() {
        console.log(`${this.nama_depan} ${this.nama_belakang}`);
    },

    set fullname(val) {
        const array = val.split(" ");
        this.nama_depan = array[0];
        this.nama_belakang = array[1];
    }
}

person.nama_depan = "Budi";
person.fullname = "Budi Galaxy";

console.log(person.fullname);
console.log(person.nama_depan);
console.log(person.nama_belakang);