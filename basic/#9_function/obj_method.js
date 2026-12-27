// function dapat ditambah dalam properti object (dictionary) jadi bisa disebut object method

const person = {
    nama : "David", // akan menjadi parameter default 
    say_hello: function (nama) {
        console.log(`Halo ${nama}`)
    }
};

person.say_hello("Budi")

// kalau obj udah ada lalu nambah function kyk gini 
const person_2 = {
    nama: "eko"
}

person.say_hello_lagi = function (nama) {
    console.log(`Halo ${nama}`)
}

person.say_hello_lagi("Budi")