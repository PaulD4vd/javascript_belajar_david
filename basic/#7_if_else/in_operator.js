const person = {
    nama_depan: "Paul",
    nama_belakang: "David"
}

const result = "nama_depan" in person ; // True
console.log(result);

if ("nama_depan" in person) {
    console.log("Nama ditemukan");
}