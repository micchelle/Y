console.log("Hello World");
alert("This is an alert box"); 
var visitorName = prompt("What's your name : ")
console.log(visitorName)
var isCoolWithIt = confirm("Are you ok with it?")
console.log(isCoolWithIt )


var a = 2 + 2 // I’m a single line comment
/*
And I’m a multi-lines comment,
Anything in here will be ignored by the Javascript
Interpreter.
var b = 3 + 3
*/


console.log(typeof(true)) // prints boolean
console.log(typeof(9000)) // prints number
console.log(typeof("Übermensch")) // prints string
console.log(typeof(anUndefinedVar)) // prints undefined
console.log(typeof(null)) // prints object

var person1 = {
	name: “Dexter”,
	age: 9000,
	isStudent: true
}

console.log(5+2);
// 7
console.log(7%5);
// 2
console.log(5**2);
// 25

// NaN
console.log(0 / 0);
console.log('Some random string' * 2);

// Infinity 
console.log(1 / 0);
console.log(Infinity * Infinity);
console.log(1e+309);

var num = 0;
console.log(num)
num ++
console.log(num)
num --
console.log(num)

var a = 5 // assigned a value of 5 to a
var b = a // assigned a (value of 5) to b, now b has a value of 5
var c = b // assigned b (value of 5) to c, now c has a value of 5
console.log(c) // prints 5
/* => we dragged the value of 5 from a all the way to c, 
through a series of //assignments (using the assignment operator “=”)*/

var a = 5
var b = 7
a += b
console.log(a) // prints 12

console.log(5 <= 5); // true
console.log(5 < 5); // false

console.log(Boolean(undefined));
console.log(Boolean(null));
console.log(Boolean(NaN));
console.log(Boolean(""));
console.log(Boolean(0));
console.log(Boolean(false));

var x = 1 // x is truthy
var y = 0 // y is falsey
var z = null // z is falsey
console.log(x && y) // prints 0
console.log(z && y) // prints null
console.log(z || x) // prints 1
console.log(y || z) // prints null

var x = 0;
var y = 10;
var z = 5;

console.log(z > x && z < y) // prints true
console.log(z > x && z <= y) // prints true
console.log(z > x && z != y) // prints true

console.log(!!NaN) // prints false
console.log(!!undefined) // prints false
console.log(!!Infinity) // prints true
console.log(!!5) // prints true

var x = "google";
x += "." + "com"
console.log(x) // prints “google.com”

var name = "Lucy";
console.log(`Yo, ${name}!`) // prints “Yo, Lucy!”

function add(a, b) {
	return a + b;
}
console.log(add( 5,2)); // prints 7

function functionName(param1,param2..paramN){
	// block of JavaScript code
}

var subtract = function( a, b ) {
    return a - b;
}

// Example 1: (Classic Function Declaration)
function cube(n){    
return n*n*n; 
}

// Example 2: (Function Expression)
var cube = function(n){    
return n*n*n; 
}

var add = function( a, b ) {
    return a + b;
}

console.log(add(0,1)) // prints 1
console.log(add()) // prints NaN

var add = function( a = 0, b = 1 ) {
    return a + b;
}

console.log(add()) 
/* prints 1 even though no arguments were given to this function call */

// 1_Defining some functions

function add( a, b ){
  return a+b;
}

var subtract=function( a, b ) {
  return a-b;
}

var multiply=function( a, b ) {
  a*b; // notice the absence of “return” here
}

// 2_Calling the predefined functions

add(2, 3) // returns 5

subtract(2, 3) // returns -1

multiply(2, 3) // returns undefined

// 1_Defining the function

function checkIfNumber( x ){
    if ( typeof x === 'number' ){
        console.log( x + ' is a number.' ); 
    }
}

// 2_Calling the function

checkIfNumber(5) // prints “5 is a number.”

checkIfNumber(“5”) // doesn't do anything, “5” was passed here as a string (non-numeric value).

checkIfNumber() // doesn’t do anything, no argument was passed to the function

// 1_Defining the function

function checkIfNumber( x ){
    if ( typeof x === 'number' ){
        console.log( x + ' is a number.' ); 
    } else {
        console.log("Oops that's not a number.");
	}
}

// 2_Calling the function

checkIfNumber(5) // prints “5 is a number.”

checkIfNumber(“5”) // prints “Oops that's not a number”

checkIfNumber() // prints “Oops that's not a number”

// 1_Defining the function

function decodeColor( code ) {
    if ( code === 1 ) {
        console.log( 'Red' );
    } else if ( code === 2 ) {
        console.log( 'Yellow' );
    } else if ( code === 3 ) {
        console.log( 'Green' );
    } else {
        console.log( 'Unknown code' );
    }
}

// 2_Calling the function

decodeColor(1) // prints Red

decodeColor(2) // prints Yellow

decodeColor(3) // prints Green

decodeColor('blah') // prints Unknown code


// 1_Defining the function

function decodeColor( code ) {
    switch( code) {
	case 1:
		console.log( 'Red' );
		break;
	case 2:
		console.log( 'Yellow' );
		break;
	case "x":
		console.log( 'Green' );
		break;
	default:
		console.log( 'Unknown code' );
	}
}
                
// 2_Calling the function

decodeColor(1) // prints Red

decodeColor(2) // prints Yellow

decodeColor("x") // prints Green

decodeColor(3) // prints Unknown code


// 1_Defining the function

function decodeColor( code ) {
    switch( code) {
	case 1:
		console.log( 'Red' );		
	case 2:
		console.log( 'Yellow' );		
	case "x":
		console.log( 'Green' );		
	default:
		console.log( 'Unknown code' );
	}
}

// 2_Calling the function

decodeColor(2) // prints Yellow 
// Green 
// Unknown code

// 1_Defining the function

function decodeColor( code ) {
    switch( code) {
	case 1:
		return 'Red';
	case 2:
		return 'Yellow';
	case "x":
		return 'Green';
	default:
		return 'Unknown code';
	}
}
// 2_Calling the function

console.log(decodeColor(2)) // prints Yellow
/*
PS: we now have to explicitly console.log the returned value of 
our function to “see” it. 
Merely executing the function won’t print anything on the 
console (although everything is working fine and as it should) 
*/

// Let’s sum the values of a small array
var numbers = [19, 65, 1, 2, 6, 1, 9, 9, 2, 1]; 

var sum = 0;
var i = 0;
while ( i < numbers.length ) {
    sum += numbers[i];
    i += 1;
}
console.log( 'The loop was executed ' + i + ' times' );
// prints The loop was executed 10 times

console.log(sum);
// prints 115


// Let’s sum the values of a small array
var numbers = [19, 65, 1, 2, 6, 1, 9, 9, 2, 1]; 

var sum = 0;
var i = 0;
do {
    sum += numbers[i];
    i += 1;
} while ( i < numbers.length )

console.log( 'The loop was executed ' + i + ' times' );
// prints The loop was executed 10 times

console.log(sum);
// prints 115

// Let’s sum the values of a small array
var numbers = [19, 65, 1, 2, 6, 1, 9, 9, 2, 1]; 
var sum = 0;

// Using the for… in loop
for ( var i in numbers) {
    sum += numbers[i];
}

console.log(sum)
// prints 115
// Let’s sum the values of a small array
var numbers = [19, 65, 1, 2, 6, 1, 9, 9, 2, 1]; 
var sum = 0;

// Using the for… of loop
for ( var value of numbers) {
    sum += value;
}
console.log(sum)
// prints 115

// Let’s sum every second element of the numbers array:
var numbers = [19, 65, 1, 2, 6, 1, 9, 9, 2, 1]; 
var sum = 0;
for ( var i in numbers ) {
        if ( i % 2 == 0 ) continue;
        sum += numbers[i]
}

var numbers = [19, 65, 1, 2, 6, 1, 9, 9, 2, 1];
var sum = 0;

for ( var i in numbers) {
	sum += numbers[i];
	if ( sum >= 100 ) {
            break;
        }
    }
console.log(sum)
// prints 103

var days=['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
console.log(days); 
// prints ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']

days.push( 'Saturday' );
console.log(days); 
// prints ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday' ]

days.unshift( 'Sunday' ); 
console.log(days); 
// prints ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday' ]

days.pop();
console.log(days);
 // prints ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday' ]

days.shift();
console.log(days); 
// prints ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday' ]

var days=['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
console.log(days);
// prints ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']

delete days[2];
console.log(days); 
// prints ['Monday', 'Tuesday', undefined, 'Thursday', 'Friday']

days[2] = 'Wednesday';
console.log(days); 
// prints ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']

delete days[7];
console.log(days);
// prints ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']

// Initializing an object literal with curly brackets
const objectLiteral = {};

// Initializing an object constructor with new Object
const objectConstructor = new Object();

//  Initializing a gimli object
const gimli = {
    name: "Gimli",
    race: "dwarf",
    weapon: "axe",
    greet: function() {
        return `Hi, my name is ${this.name}!`;
    },
};
console.log(gimli)
// prints {name:"Gimli", race:"dwarf", weapon:"axe", greet:f greet {...}}

//  Initializing a gimli object
var gimli = {
    name: "Gimli",
    race: "dwarf",
    weapon: "axe",
    greet: function() {
        return `Hi, my name is ${this.name}!`;
    },
};
// Retrieving the value of the weapon property using the dot notation
console.log(gimli.weapon); // prints “axe”
// Retrieving the value of the weapon property using the bracket notation
console.log(gimli["weapon"]); // prints “axe”

// Initializing a gimli object
var gimli = {
    name: "Gimli",
    race: "dwarf",
    weapon: "axe",
    greet: function() {
        return `Hi, my name is ${this.name}!`;
    },
};

// Calling an object method using the dot notation
console.log(gimli.greet()); 
// prints "Hi, my name is Gimli!"


//  Initializing a gimli object
var gimli = {
    name: "Gimli",
    race: "dwarf",
    weapon: "axe",
    greet: function() {
        return `Hi, my name is ${this.name}!`;
    },
};

// Adding a new age property to gimli using the dot notation
gimli.age = 139;

// Adding new age property to gimli using the dot notation
gimli["age"] = 139;
// Adding a new fight method to gimli
gimli.fight = function() {
    return `Gimli attacks with an ${this.weapon}.`;
}

console.log(gimli)
// prints {name: "Gimli", race: "dwarf", weapon: "axe", age: 139, greet: ƒ, fight: ƒ}

// Calling the newly created method fight
console.log(gimli.fight());
// prints "Gimli attacks with an axe."

// Updating weapon from axe to battle axe
gimli.weapon = "epic battle axe";

// Calling the previously created method fight AGAIN
console.log(gimli.fight());
// prints "Gimli attacks with an epic battle axe."