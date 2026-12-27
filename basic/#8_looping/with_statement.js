// menurunkan cakupan data bisa akses property dalam suatu objek tanpa harus menyebut data

// tanpa with statement 

const person = {
    nama_depan : "Paul",
    nama_tengah : "David",
    nama_belakang : "Djukardi"
};

console.log(person.nama_depan);
console.log(person.nama_tengah);
console.log(person.nama_belakang)

// dengan with 

with (person) { // gabisa digunakan dalam strict mode karena membuat kode menjadi ambigu  (Gak rekomend dipakek y !)
    console.log(nama_depan);
    console.log(nama_tengah);
    console.log(nama_belakang);
}