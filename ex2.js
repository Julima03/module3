let three = "3"
let four = "4"
let thirty = "30"
//what is the value of the following expressions?
let addition = three + four // 34 - not correct if expecting number addition - fixing: let addition Number(three) + Number(four);
let multiplication = three * four // 12
let division = three / four // 0.75
let subtraction = three - four // -1
let lessThan1 = three < four // true - ro fix this you need 
let lessThan2 = thirty < four // true - not correct if expecting numeric comparison - it's a string comparison and three comes before 4 - 
// fixing: let lessthan2 = Number(thirty) < Number(four)


console.log (addition, multiplication, division, subtraction, lessThan1, lessThan2)