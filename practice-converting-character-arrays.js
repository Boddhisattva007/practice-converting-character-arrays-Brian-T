/*
Instructions
You are working as a software engineer for a secret agency that needs a way to
encrypt and decrypt messages. The agency communicates using character
arrays instead of plain text to ensure the messages are secure.
Tasks
Task 1: Decode the Following Reversed Messages
Use .split(''), reverse.(‘’) and .join('') to convert messages between strings and
arrays dynamically. Then log the messages.
1. Message 1: " !yako eb ll'uoy dna ,gniog peeK !sgnittes fo yteirav a ni slliks
gnidoc esu osla nac uoY !ti teg ll'uoy ,tsisrep uoy fi tub ,tsrif ta drah mees yam
gnidoC"
2. Message 2: "!ecitcarp htiw retteb teg ll‘uoy ,emit ekaT .tsrif ta drah leef lliw
gnitirw edoc tuB"
3. Message 3: "!elpoep rehto morf tnereffid on era uoy ,elbuort evah uoy fI
.lanoisseforp a ekil leef ot evah t'nod uoY"
4. Message 4: ".rettam llits yeht ,smargorp llams etirw ylno nac uoy fI .tnemom
tcefrep eht rof tiaw t'noD .yadot trats tsuJ"
*/

let secretMessageOne = `"!yako eb ll'uoy dna ,gniog peeK !sgnittes fo yteirav a ni slliks gnidoc esu osla nac uoY !ti teg ll'uoy ,tsisrep uoy fi tub ,tsrif ta drah mees yam gnidoC"`
console.log("\nMessage 1: ");
console.log(secretMessageOne.split("").reverse().join(""));

let secretMessageTwo = "!ecitcarp htiw retteb teg ll‘uoy ,emit ekaT .tsrif ta drah leef lliw gnitirw edoc tuB"
console.log("\nMessage 2: ");
console.log(secretMessageTwo.split("").reverse().join(""));

let secretMessageThree = "!elpoep rehto morf tnereffid on era uoy ,elbuort evah uoy fI .lanoisseforp a ekil leef ot evah t'nod uoY"
console.log("\nMessage 3: ");
console.log(secretMessageThree.split("").reverse().join(""));

let secretMessageFour = ".rettam llits yeht ,smargorp llams etirw ylno nac uoy fI .tnemom tcefrep eht rof tiaw t'noD .yadot trats tsuJ"
console.log("\nMessage 4: ");
console.log(secretMessageFour.split("").reverse().join(""));
console.log("");

/*
Task 2: Write your own reverse messages
1. First, write your own short messages of inspiration (without reversing them).
2. Then, use .split(''), reverse.(‘’) and .join('') to convert messages between
strings and arrays dynamically so that you have a reverse output.
3. Then log the messages.
*/

let inspiringMessage = "When you look all the way up at the top of the mountain, you see how much further you still have to go, which can be disheartening sometimes. In those instances, it's better to keep your eyes down and just focus on moving one foot at a time."
console.log("\nInspiring Message: ");
console.log(inspiringMessage.split('').reverse().join(""));
console.log("");
