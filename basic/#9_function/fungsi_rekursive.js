// rekursive function adalah sebuah kemampuan yang memanggil fungsi dirinya sendiri 

// contoh ni factorial loop atau 10!

function factorial(value) {
    let result = 1;
    for (let i = 1; i <= value; i++) {
        console.log(`${result} * ${i} = ${result*i}`);
        result *= i;
    }

    return result
}

console.log(factorial(7));

// menggunakan factorial 

function factorialrekursiv(value){
    if (value === 1) {
        return 1;
    } else {
        return value * factorialrekursiv(value-1);
        
    }
}

console.log(factorialrekursiv(5));
// 5 dikali factorialrekursive(4)
// 4 dikali factorialrekursive(3)
// 3 dikali factorialrekursice(3)