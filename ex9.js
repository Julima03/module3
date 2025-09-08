let teamSports = ["Hockey", "Cricket", "Volleyball"];
let moreSports = [...teamSports];

moreSports.push("Football");
moreSports.unshift("Badminton");

let dog = "Bingo";
let dog2 = dog;
dog = "Hello";

let cat = {
    name: "Fluffy",
    breed: "Siberian"
};
let cat2 = cat;
cat2.name = "Bowie";

// console. 10g ("teamSports", teamSports);

// console. log("moreSports", moreSports);
console.log ("teamsports", teamSports)
console.log("dog", dog);
console.log("dog2", dog2);
console.log("cat", cat);

// Change the way the moreSports and cat2 variable are created to ensure the originals remain independent
let moreSports = [...teamSports]; 
moreSports.push("Squash");
console.log(moreSports, teamSports); // original array remains the same

let cat2 = { ...cat1, name: "Luna" }; 
console.log(cat2, cat1); // original object remains the same
console.log(Boolean(cat2 == cat1)); // false
