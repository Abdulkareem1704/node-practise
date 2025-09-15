

// const text = "I Love JavaScrip"

// console.log(text.match(/Java/))


// // . -> matches any single character expect new line
// const t1 = "a1b a_b axb aXXb"
// console.log(t1.match(/a.b/))

// // /g give all accourence of the match without /g it will give only the first occourence 


// // [abc] -> matches one single character form the string like a ,b or c 
// // at -> matches string "at"
// const t2 = "apple bat cat dog"
// console.log(t2.match(/[abc]at/g))


// // [^abc] -> matches any character expect a,b and c
// const t3 = "apple bat cat rat dog"
// console.log(t2.match(/[^bc]at/g))// check this 

// console.log("hi. there")

// \d -> matches with [0-9]
// + -> means 1 or more character
const t4 = "Room 123"
console.log(t4.match(/\d+/))

// \w - word character [a-zA-Z0-9]

console.log(t4.match(/\w+/g))

// * → 0 or more

// + → 1 or more

// ? → 0 or 1

// {n} → exactly n

// {n,} → n or more

// {n,m} → between n and m

// ^ → start of string

// $ → end of string


// console.log("ab abb abbb a".match(/ab*/g));
// // → [ 'ab', 'abb', 'abbb', 'a' ]   (b appears 0+ times)

// console.log("ab abb abbb".match(/ab+/g));
// // → [ 'ab', 'abb', 'abbb' ]   (b appears 1+ times)

// console.log("ab abb a".match(/ab?/g));// check abb
// // → [ 'ab', 'ab', 'a' ]   (b appears 0 or 1 time)

// console.log("1234".match(/\d{2}/g));
// // → [ '12', '34' ]   (groups of 2 digits)

// console.log("12345".match(/\d{2,4}/g));
// // → [ '1234', '5' ]   (2–4 digits at a time)


console.log("Hello World".match(/^Hello/));
// → [ 'Hello' ]   (matches only at start)

console.log("Hello World".match(/World$/));
// → [ 'World' ]   (matches only at end)




