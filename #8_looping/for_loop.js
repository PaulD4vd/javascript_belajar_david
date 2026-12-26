for (let counter = 1; counter <= 10; counter++) {
    console.log(`Perulangan ke ${counter}`);
}
console.log("\n");
for (let counter = 10; counter >= 1; counter--) {
    console.log(`Perulangan ke ${counter}`);
}
console.log("\n");
for (let counter = 1; counter <= 10; counter += 2) {
    console.log(`Perulangan ke ${counter}`);
}


console.log("\n");
for (i = 0; i <= 10; i++) {
    for (j = 0; j <= 10; j++) {
        console.log(`${i} - ${j} = ${Number(i - j)}`);
    }
}

let urutan = [];
for (urutan_isi = 0; urutan_isi <10; urutan_isi++){
    urutan.push(urutan_isi);

}
console.log(urutan);