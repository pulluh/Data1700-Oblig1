const metersToYards = 1.0936132983;

function metersToYards(meters) {
    return meters * metersToYards
}

let meters = 350;

let yards = metersToYards(meters);

console.log(meters + " meters is " + yards + " yards");

if (yards > 300) {
    console.log("That is a really long golf drive may i say!");
}
