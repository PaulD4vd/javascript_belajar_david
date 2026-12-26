// rest parameter (kayak args kalau di python)

// rest bersifat lokal dalam sebuah function harus di paling akhir (a, b , c, rest)

function sum(nama, ...data) {
    let total = 0
    for (let i = 0; i < data.length; i++) {
        total += data[i];
    }

    console.log(`Total ${nama} is ${total}`);
}

sum("Apel", 5, 5, 6, 7, 7, 4, 3, 4, 3);
sum("Melon", 10, 20, 30, 40);

// ngirim dara array ke rest itu gabisa 
// jadi kita bisa ganti array jadi spread syntax

sum("Kacang", ...[1, 2, 3, 4, 5, 6, 7, 8])

//