// given an integer x, retunr true if x id a palindrome and false otherwise

function ispalindrome(num) {

    if (num < 0) return false; // because negative numbers are not palindrome 

    let original = num;
    let reversed = 0;

    while (num > 0) {
        let digit = num % 10;
        reversed = reversed * 10 + digit; //0*10+1 , 1*10+2= 12, 12*10+1= 121
        num = Math.floor(num / 10); // to remove the last number
    }
    // while loop closes after this

    return original === reversed;
}

console.log(ispalindrome(151));
console.log(ispalindrome(1621));
console.log(ispalindrome(12871));
console.log(ispalindrome(121));