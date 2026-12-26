// undefined tipe data yang mewakilkan data yang blm di definisikan 

let name;

if (name === undefined) {
    console.log("undefined");
} else {
    console.log("defined");
}

const names = ["Eko", "Kurniawan"];
if(names[1] === undefined) {
    console.log("Undefined");
} else {
    console.log("Array defined")
}

delete names[0];
if(names[0] === undefined) {
    console.log("Undefined");
} else {
    console.log("Array defined")
}

console.table(names);

/// undefined object propert

const person = {
    name : "David"
};

if(person.name === undefined) {
    console.info("Object undefined");
}else {
    console.info("Object defined")
}