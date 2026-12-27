// arrow function bisa digunakan di object namun gabisa akses argument dan this kalau pakek this pemilik fungsi adalah window
const person = {
    nama : "David",
    say_hello : (nama) => {console.log(`Halo ${nama}`)}
}

person.say_hello("budi");