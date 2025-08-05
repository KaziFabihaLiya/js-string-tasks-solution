// Task 1
 a = 'Fabiha';

let count = 0;

for (let x of a){
    if (x === 'a'){
        count += 1;
    }
}
console.log(count)

// Task 2

 a = 'FabihaAAAA';

let countA = 0;

for (let x of a){
    if (x === 'a' || x === 'A'){
        countA += 1;
    }
}
console.log(countA)

// Task 3

 a = 'Fabihaaeiu';

let checkVowels = false;
let vowela = 'a';
let counta = 0;
let vowelb = 'e';
let countb = 0;
let vowelc = 'i';
let countc = 0;
let voweld = 'o';
let countd = 0;
let vowele = 'u';
let counte = 0;


for (let x of a){
    if (x === 'a'){
        counta += 1;
    }
    else if (x === 'e'){
        countb += 1;
    }
    else if (x === 'i'){
        countc += 1;
    }
    else if (x === 'o'){
        countd += 1;
    }
    else if (x === 'u'){
        counte += 1;
    }

    if (counta > 0 && countb > 0 && countc > 0 && countd>0 && counte > 0){
        checkVowels = true;
    }

}
console.log(checkVowels)
// Task 4

let letter = "X";
letter = letter.replace("X", "Y");
console.log(letter);

// Task 5

let namE = 'indifubvieabihaaeiu';
let firstLetter = namE[0].toUpperCase();
console.log(firstLetter+ namE.slice(1))
