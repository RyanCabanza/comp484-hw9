/* Set 1 Solutions
---------------------------------*/

// Exercise 1
var a = 10 / 2;
var b = 8 - 4;
var c = 5 * a;
var ex1Solution = 3 + c - b;
console.log("Exercise 1: 3 + 5 * (10 / 2) - (8 - 4) = " + ex1Solution);


// Exercise 2
var projectIdentifier = "COMP484";
ProjectIdentifier = "JS_Advanced";
/* Reassignment fails because javascript is case-sensitive.
The variable we declared previously uses a lower-cased 'p'. */
console.log("Exercise 2: " + projectIdentifier + " (before reassignment)")

projectIdentifier = "JS_Advanced";
console.log("Exercise 2: " + projectIdentifier);


// Exercise 3
var courseDescription = "The course is \"interactive\" and involves 'scripting' logic.";
console.log("Exercise 3: " + courseDescription);


// Exercise 4
var errorMessage = 'An internal server error occurred: \"Access Denied\"';
console.log("Exercise 4: " + errorMessage);


// Exercise 5
var valueA = 10;
var valueB = "4";
var resultSubtraction = valueA - valueB;
var resultMultiplication = valueA * valueB;
console.log("Exercise 5: ");
console.log("valueA - valueB = " + resultSubtraction);
console.log("valueA * valueB = " + resultMultiplication);
console.log("Type of valueB:", typeof valueB);
console.log("Type of resultSubtraction:", typeof resultSubtraction);
console.log("Type of resultMultiplication:", typeof resultMultiplication);


/* Set 2 Solutions
---------------------------------*/

// Exercise 6
var unassignedVar;
var explicitNull = null;
console.log("Exercise 6: ");
console.log("Type of unassignedVar: ", typeof unassignedVar);
console.log("Type of explicitNull: ", typeof explicitNull);
/* typeof null returns "object" because it is an old bug that originates
from early Javascript. Back when JS was being developed, the type tap for
objects was 0. Because the NULL pointer typically has a value of 0x00 in
memory, the typeof operator identifies it as an object. */


// Exercise 7
var isBlocking = true;
console.log("Exercise 7: ");
console.log("Type of isBlocking: ", typeof isBlocking + " (before reassignment)");
isBlocking = "true";
console.log("Type of isBlocking: ", typeof isBlocking);

// Exercise 8
// var 123abc; 				Starting with a number throws off the engine's parsing
// var exercise eight;		Spaces are used to separate different elements of code		
// var exerise#eight;		'#' already have their own usage in Javascript, being used to denote private classes


// Exercise 9
var counterValue = 50;
counterValue /= 5; counterValue -= 3;
console.log("Exercise 9: " + counterValue);


// Exercise 10
var x = 10;
var y_post = x++;
console.log("Exercise 10: ");
console.log("x = " + x);
console.log("y_post = " + y_post);

var x = 10;
var z_pre = ++x;
console.log("z_pre " + z_pre);
console.log("x = " + x);

// for y_post, the value of x is returned first, then it is incremented
// for z_pre, x is incremented first, then the new value is returned
// in both cases, x becomes 11


/* Set 3 Solutions
---------------------------------*/

// Exercise 11
var testNumber = 0;
var testBoolean = false;

if (testNumber == testBoolean){
	console.log("Exericise 11: 0 and false are loosely equal");
}

// Javascript handles boolean data in binary. false is read as 0.


// Exercise 12
var versionA = 10.0;
var versionB = "10.0";

if (versionA !== versionB){
	console.log("Exercise 12: 10.0 and \"10.0\" are not strictly equal");
} else {
	console.log("Exercise 12: 10.0 and \"10.0\" are strictly equal");
}


// Exercise 13
var isLoggedIn = true;
var isSubscriber = false;
var isTrialExpired = false;

if ((isLoggedIn && isSubscriber) || (isLoggedIn && !isTrialExpired)){
	console.log("Exercise 13: Access granted");
} else {
	console.log("Exercise 13: Access denied");
}

/* Although the user isn't a subscriber, they're logged in and their trial
hasn't expired, granting them access. */


// Exercise 14
var conditionA = true;
var conditionB = false;

if ((conditionA || conditionB) && !(conditionA && conditionB)) {
	console.log("Exercise 14: XQR Success");
} else {
	console.log("Exercise 14: XQR Fail");
}


// Exercise 15
var scriptLoadType = "deferred";
var loadStatus;

if (scriptLoadType === "deferred") {
	loadStatus = "Non-blocking";
} else {
	loadStatus = "Potentially Blocking";
}

console.log("Exercise 15:");
console.log("Using if/else: " + loadStatus);

var loadStatusTernary = (scriptLoadType === "deferred")
	? "Non-blocking"
	: "Potentially Blocking";

console.log("Using ternary operator: " + loadStatusTernary);


/* Set 4 Solutions
---------------------------------*/

// Exercise 16
function calculateRenderTime() {
	// body code will go here
}

/* This function will calculate the total time taken by a web
page to render */


// Exercise 17
var date = new Date();

var month = date.getMonth() + 1;
var day = date.getDate();
var year = date.getFullYear();

// Ensure double digits for month and day
if (month < 10) {
	month = "0" + month;
}

if (day < 10) {
	day = "0" + day;
}

var formattedDate = "Today is " + month + "/" + day + "/" + year;

console.log("Exercise 17: " + formattedDate);


// Exercise 18
var val1 = 20;
var val2 = "5";

var sumResult = val1 + val2;
var diffResult = val1 - val2;

console.log("Exercise 18:");
console.log("sumResult = " + sumResult);
console.log("diffResult = " + diffResult);


/* The + operator has multiple usages in Javascript. When dealing with
two numeric values, + will return the sum of those values. But when a
string is involved, + will concatenate the two variables into a single=
string. (i.e. 20 + "5" -> "205"). The - operator, on the other hand, does
not have this multi-purpose functionality. */


// Exercise 19
var dataInput = 484;

if (typeof dataInput === "number") {
	console.log("Exercise 19: Input is numeric")
} else {
	dataInput = true;
	console.log("Exercise 19: New typeof = ", typeof dataInput);
}


// Exercise 20
var header = document.createElement("h1");
header.textContent = "Interactive Layer Loaded";
document.body.appendChild(header);

/* If this script is placed inside the <head> section of an HTML document
without using the 'defer' or 'async' attributes, it will execute before
the browser has finished parsing the <body>. This results in the error
"Cannot set property 'innerHTML' of null". */