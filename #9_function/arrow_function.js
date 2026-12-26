// cara lebih mudah membuat arrow function => 
// ada limitasi 
// gabisa fitur args obj gabisa function generator 

const sayhello = (nama) => {
    const say = `Hello ${nama}`;
    console.log(say);
}

sayhello("David");

const angka_genap = (value) => {
    for (let i = 1; i <= value; i++){
        if (i % 2 === 0){
            const genap = `genap ${i}`;
            console.log(genap)
        }
    }
}

angka_genap(10);

// arrow function bisa dibuat tanpa block atau tanpa {} tapi hanya jika function nya sederhana

const sayhellolagi = (nama) => console.log(`Hello ${nama}`);

sayhellolagi("Eko kurniawan");

// arrow function bisa mengembalikkan return value 

const sum = (first, second) => first + second;

console.log(sum(100, 100));

// arrow function bisa menggunakan tanda kurung parameter Notes hanya bisa 1 parameter

const say_hello = nama => console.log(`Hello ${nama}`);

say_hello("David");

// arrow function bisa digunakan sebagai parameter di fungsi lain

function kasi_aku_nama(callback) {
    callback = "David";
}

kasi_aku_nama(nama_orang => console.log(`Halo ${nama_orang}`));
