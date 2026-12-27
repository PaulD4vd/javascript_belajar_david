// destruktur bisa digunakan untuk membongkar value value di array atau object kedalam variabel

// tanpa destruktur 
const nama = ["Paul", "David", "Djukardi"];
const nama_depan = nama[0];
const nama_tengah = nama[1];
const nama_belakang = nama[2];

console.log(nama_depan);
console.log(nama_tengah);
console.log(nama_belakang);

{
    const nama2 = ["Paul", "David", "Djukardi", "Khannedy", "Kenny"];
 [firstname, middlename, lastname, ...other] = nama2;

console.log(firstname);
console.log(middlename);
console.log(lastname);
console.table(other);
}

{
    const orang = {
    firstname: "Eko",
    lastname: "Djukardi",
    alamat: {
        jalan: "kosong",
        kota: "jakarta",
        negara: "indonesia"
    },
    hobi : "Ngoding"
};

const {firstname, lastname, alamat: {jalan, kota, negara}, ...other} = orang;
console.log(firstname);
console.log(nama_belakang);
console.log(jalan);
console.log(kota);
console.log(negara);
console.log(other);
}

// bisa juga dipakek dalam function kalau obj property

{
    const displayperson = ({firstname, middlename, lastname}) => {
        console.log(firstname),
        console.log(middlename),
        console.log(lastname)
    };

    const person = {
        firstname: "Eko",
        middlename: "Kurniawan",
        lastname: "Khannedy"
    };

    displayperson(person);
}

// array NOTES: bisa ditambahin default value juga [second = 1] = [] default nilai sekaligus default array

const sum = ([first], [second = 1] = []) => { return first + second};

console.log(sum([10], [20]));
console.log(sum([10]));