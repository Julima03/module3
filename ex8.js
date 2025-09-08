const sydney = {
name: 'Sydney',
population: 5_121_000,
state: 'NSW',
founded: '26 January 1788',
timezone: 'Australia/Sydney'
}

function printObject (obj) {
    for (let key in obj) {
        console.log (`${key}: ${obj[key]}`);
    }
}

console.log ("Sydney")
printObject(sydney);

const valencia = {
name: 'Valencia',
population: 825_498,
state: 'Valencian Community',
founded: '138 B.C',
timezone: 'Central European Time/Valencia'
}

function printObject (obj) {
    for (let key in obj) {
        console.log (`${key}: ${obj[key]}`);

    }
}

console.log ("Valencia")
printObject(valencia);