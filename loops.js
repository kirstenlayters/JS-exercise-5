let numbers = [1, 2, 3, 4, 5];

for (let a=0; a<numbers.length; a++){
    console.log(numbers[a]);
}

let count = 5;
while (count >= 1) {
    console.log(count);
    count--;
}

for (let i=0; i <numbers.length; i++){
    if (numbers[i] %2===0){
        console.log(numbers[i] + " is even");
    }
}

let sum = 0;
for (let i =0; i<numbers.length; i++){
    sum += (numbers[i]);
    console.log(sum);
}

//person i worked with is Muhammad Qasim Moos