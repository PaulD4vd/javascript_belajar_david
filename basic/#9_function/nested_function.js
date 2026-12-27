// nested function itu buat fungsi dalam sebuah fungsi dan hanya bisa diakses dalam sebuah fungsi yang sama (local)

function outer() {
    function inner(){
        console.log("Hello world");
    }

    inner()
}

outer();