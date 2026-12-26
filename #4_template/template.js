const nama_depan = "Paul";
const nama_tengah = "David";
const nama_belakang = "Djukardi";

const template = ` Nama : ${nama_depan} ${nama_tengah} ${nama_belakang}`;

console.log(template)
 
let nilai = 60;
const template2 =`\nNama : ${nama_depan}, lulus : ${nilai > 70}`;
console.log(template2);

// multi line string

const multiline = `
Nama saya Eko, saya sekarang kerja
sering juga bikin konten programming
kalo lagi males paling tidur
`;

console.log(multiline);