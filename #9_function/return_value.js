// di javascript hanya bisa mengembalikkan satu data dalam sebuah function

function sapa_nama(nama_depan, nama_belakang){
    const sapa = `Halo ${nama_depan} ${nama_belakang}`;


    return sapa;
}

console.log(sapa_nama("Paul David", "Djukardi"))

// meskipun cuman bisa value namun bisa ditumpuk berlapis

let value = 87;
function getFinalValue(value){
    if (value > 90) {
        return "A";
    } else if (value > 80) {
        return "B";
    } else if (70) {
        return "C"
    } else {
        return "D"
    }
}

console.log(getFinalValue(value));

// exit kalau di js bisa pakek return
function isContains(array, search_value) {
    for (const isi of array) {
        console.log(`iterasi ke ${isi}`)
        if (isi === search_value) {
            return true;
        }
    }
    return false;
}

const array = [1, 3, 4, 5, 2, 6, 2, 6, 7, 87];
const search_value = 4;

const found = isContains(array, search_value);
console.log(found);