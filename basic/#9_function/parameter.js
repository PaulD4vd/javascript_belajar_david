function sapa_nama(nama_pertama, nama_kedua) {
    console.log(`Halo ${nama_pertama}, ${nama_kedua}`);
}

sapa_nama("Paul", "David");

// function bisa dijadiin sebagai value

let say = sapa_nama;

say("Budi", "Galaxy");


// function di parameter memanggil function lain dalam sebuah function

function kasi_aku_nama(callback) {
    callback("Eko", "Khannedy");
}

kasi_aku_nama(sapa_nama);
kasi_aku_nama(say);