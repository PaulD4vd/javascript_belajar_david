let say = function (nama) {
    console.log(` Halo ${nama}`)
}

say("David");

function givemename(callback) {
    callback("Eko");
}

givemename(function(nama){
    console.log(`Hi ${nama}`)
})