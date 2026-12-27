// scope atau cakupan merupakan sebuah area akses suatu data 
// ada dua jenis scope global dan local scope
// data di global dapat diakses di lokal namun data di lokal hanya bisa di akses sesama lokal

let counter = 0; // global scope

function hitme(){
    counter++; // didalam function local scope
}
function other(){
    // local scope
}

hitme();
hitme();

// function first(){
//     let first_var = "First"; // Local variable
// }

// function second(){
//     let second_var = "Second"; // Local variable
// }

// first();
// second();

// nested function scope
function outer() {
    let first_var_2 = "First" // outer ke inner bisa di akses inner ke outer gabisa 

    function inner() {
        console.info(first_var_2);
    }

    inner();
}
console.log(outer());