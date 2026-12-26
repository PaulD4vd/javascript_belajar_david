let counter = 1;
while (true) {
    console.log(`Perulangan ke ${counter}`);
    counter++;

    if (counter > 5) {
        break;
    }
}
console.log("\n")
for (counter = 1; counter <= 100; counter++) {
    console.log(`Perulangan ke ${counter}`);

    if (counter >= 10) {
        break;
    }
}
console.log("\n")
for (let i = 0; i <= 100; i++) {
    if (i % 2 === 0) {
        continue;
    }
    console.log(`Perulangan ganjil ${i}`);
}
console.log("\n")
for (let j = 0; j <= 100; j++) {
    if (j % 2 != 0) {
        continue;
    }
    console.log(`Perulangan genap ${j}`);
}