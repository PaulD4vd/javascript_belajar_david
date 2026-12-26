const nilai_ujian = 70;
const nilai_absensi = 73;

const lulus_ujian = nilai_ujian > 75;
const lulus_absensi = nilai_absensi > 75;

console.log("\n" + lulus_ujian);
console.log(lulus_absensi);

const lulus = lulus_ujian && lulus_absensi;

// string format 
const hasil = `Horeee aku : ${lulus}`;
console.log(hasil)