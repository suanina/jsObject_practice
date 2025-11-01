/*----------Write a JavaScript function that reverses a number. Example x = 32243 Expected Output : 34223-----------*/



function r(n)
{
    // n = n + "";
    return n.split("").reverse().join("");
}
console.log(String(r("ritika")));