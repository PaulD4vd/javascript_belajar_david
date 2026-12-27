// variabel di JS 

//Deklarasi
var full_name;
var nama_depan;
var nama_tengah;
var nama_belakang;

// refrensi ubah variabel 

full_name = "Paul David Djukardi" ; //bisa diubah berkali kali
nama_depan = "Paul";
nama_tengah = "David";
nama_belakang = "Djukardi"

document.writeln(full_name);
document.writeln("</br>");
document.writeln(nama_depan);
document.writeln("</br>");
document.writeln(nama_tengah);
document.writeln("</br>");
document.writeln(nama_belakang);
document.writeln("</br>");

// buat variabel langsung dengan isi value 
var full_name_baru = "Eko kurniawan khannedy";

// akses variabel
document.writeln(full_name_baru);
document.writeln("</br>");
document.writeln(full_name_baru);
document.writeln("</br>");
document.writeln(full_name_baru);
document.writeln("</br>");

// setelah 2015 ada kata kunci baru untuk membuat variabel namanya let dan const 
// sudah tidak direkomendasikan lagi pakai kata kunci var 
let gaya_sapaan = "Halo Semua";

document.writeln("</br>");
document.writeln(gaya_sapaan);
document.writeln("</br>");

gaya_sapaan = "Woi lu pantek" ;

document.writeln("</br>");
document.writeln(" hai " + gaya_sapaan);
document.writeln("</br>");

const aplikasi = "Belajar javascript dasar";

aplikasi = "konstanta gabisa diubah"

document.writeln(aplikasi) // ini gak bakal muncul 