//1.Greeting Functions
function a(name) {
    return "Hello," + name
}
console.log(a("venkatesh"));
console.log(a("Sai"));
console.log(a("Ravi"));

//2.Sum Functions
function b(a, b) {
    return a + b
}
console.log(b(10, 30));
console.log(b(20, 90));
console.log(b(55, 67));


//3.Suare Functions
function square(num) {
    return num * num;
}
console.log(square(9));
console.log(square(6));
console.log(square(3));

// Average Function
function average(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    return sum / arr.length;
}
console.log(average([2, 5, 2]));
console.log(average([5, 1, 8]));
console.log(average([2, 5, 2]));


//5.function definition VOWELS
function checkVowels(str) {
    let vowels = "aeiouAEIOU";
    for (let i = 0; i < str.length; i++) {
        if (vowels.includes(str[i])) {
            return "It containts Vowels";
        }
    }
    return "it doesnt contains vowels";
}
console.log(checkVowels("hello"));
console.log(checkVowels("l11"));
console.log(checkVowels("sky"));
console.log(checkVowels("apple"));

//6.Convert Temparature Function
function convertTemparature(temp, scale) {
    if (scale === "C") {
        // Fahrenheit to Celsius
        return (temp - 32) * 5 / 9;
    } else if (scale === "F") {

        // Celsius to Fahrenheit
        return (temp * 9 / 5) + 32;

    } else {
        return "Inavalid scale(use 'C' or 'F')";
    }

}
// Testing the function
console.log(convertTemparature(32, "C"));
console.log(convertTemparature(100, "C"));
console.log(convertTemparature(0, "F"));
console.log(convertTemparature(25, "F"))







