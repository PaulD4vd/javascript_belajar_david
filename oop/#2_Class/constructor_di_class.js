// di class kita bisa menambah constructor dimana dengan menggunakan constructor 
// kita juga bisa menambah parameter saat pertama kali membuat object

// membuat constructor di class kita bisa menggunakan kata kunci constructor
// soalnya kelas gabisa dikasi parameter makanya kita kasi constructor 

class Person {
    constructor(nama) {
        
        console.info(`Halo ${nama}`)

    }
}

const eko = new Person("Eko");
console.info(eko)

const budi = new Person("Budi");
console.log(budi);