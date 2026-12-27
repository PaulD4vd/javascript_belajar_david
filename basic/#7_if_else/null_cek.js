// null merupakan representasi data kosong 

// null berbeda dengan undefined null berarti variabel yang sudah ditambahkan variabel nya hanya saja value nya null 
// sedang kan undefine adalah variabel belom ditambahkan nilainya

let nama = null;

if (nama === undefined) {
    console.log("Hello undefined");
} else if (nama === null) {
    console.log("Hello null");
} else {
    console.log(`Hello ${nama}`)
}