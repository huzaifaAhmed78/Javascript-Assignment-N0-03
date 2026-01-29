// ________________________ Chapter No 9 to 11 ____________________

// ________________________ Question No 01 ________________________

// var user=prompt("Enter your City Name",)
// var city= user.toLocaleLowerCase()
//  if (city === 'karachi'){
//     document.writeln("<h3>Welcome to City of Lights</h3>")}
//  else{
//     document.writeln("<h3>Welcome to your city ",city,"</h3\n>")}

// ________________________ Question No 02 ________________________

// var gender= prompt("Enter your Gender male or Female?")
// var Gender = gender.toLocaleLowerCase()
//  if (Gender === "male"){
//     document.writeln("<h3>Good Morning Sir</h3>")}
//  else if (Gender === "female"){
//     document.writeln("<h3>Good Morning Ma’am</h3>")}
//  else{
//     document.writeln("<h3>Enter Correct Gender Male or Female Only!</h3>")}
 
// ________________________ Question No 03 _________________________

// var color= prompt("Enter your traffic signal color for Knowing Message")
// var Color = color.toLocaleLowerCase()

// document.writeln("<table border='1' cellpadding='10'>")
// document.writeln("<tr><th>Signal color</th><th>Message</th><tr>")
//  if (Color == "red"){
//     document.writeln("<tr><td>RED</td><td>Must Stop</td><tr>")
//  }
//  else if (Color == "yellow"){
//     document.writeln("<tr><td>Yellow</td><td>Ready to Move</td><tr>")
//  }
//  else if (Color == "green"){
//     document.writeln("<tr><td>Green</td><td>Move now</td><tr>")
//  }
//  else{
//     document.writeln("<h1>Enter correct color!</h1>")
//  }

// ________________________ Question No 04 _________________________

// var input = prompt("Enter remaining fuel in your car in Liters");
// var remainingFuel = parseFloat(input);

// if (remainingFuel < 0.25) {
//     document.writeln("<h3>Please refill the fuel in your car</h3>");
// } else {
//     document.writeln("<h3>Your Car fuel is Good</h3>");
// }

// ________________________ Question No 05 _________________________

// A

// var a = 4;
// if (++a === 5){
// alert("given condition for variable a is true");}  {Alert Message is Running}

// B

// var b = 82;
// if (b++ === 83){
// alert("given condition for variable b is true");} {Alert Message is Not Running}

// C

// var c = 12;
// if (c++ === 13){
// alert("condition 1 is true");}
// if (c === 13){
// alert("condition 2 is true");}
// if (++c < 14){
// alert("condition 3 is true");}
// if(c === 14){
// alert("condition 4 is true");} {This Alert Message is Running}


// D

// var materialCost = 20000;
// var laborCost = 2000;
// var totalCost = materialCost + laborCost;
// if (totalCost === laborCost + materialCost){
// alert("The cost equals");} {Alert Message is Running}

// E

// if (true){
// alert("True");} {This Alert Message is Running}
// if (false){
// alert("False");}

// F

// if("car" < "cat"){
// alert("car is smaller than cat");}  {Alert Message is Running}

// ________________________ Question No 06 _________________________

// var TotalMarks = +prompt("Enter your Total Marks")
// var obatMarks1 = +prompt("Enter your Obatained Marks out of 100 in Subject 1")
// var obatMarks2 = +prompt("Enter your Obatained Marks out of 100 in Subject 2")
// var obatMarks3 = +prompt("Enter your Obatained Marks out of 100 in Subject 3")
// var TotalObatMarks = obatMarks1 + obatMarks2 + obatMarks3
// var percentage = TotalObatMarks/ TotalMarks * 100 
// document.writeln("<h1>Marks Sheet</h1>")
// document.writeln("<h3>Total Marks: ",TotalMarks,"</h3>")
// document.writeln("<h3>Total Obatained Marks: ",TotalObatMarks,"</h3>")
// document.writeln("<h3>Percentage: ",percentage,"%</h3>")
// if (percentage >= 80){
//     document.writeln("<h3>Grade: A-One</h3>")
//     document.writeln("<h3>Remarks: Excellent</h3>")
// }
// else if (percentage >= 70){
//     document.writeln("<h3>Grade: A</h3>")
//     document.writeln("<h3>Remarks: Good</h3>")
// }
// else if (percentage >= 60){
//     document.writeln("<h3>Grade: B</h3>")
//     document.writeln("<h3>Remarks: You need to improve</h3>")
// }
// else{
//     document.writeln("<h3>Grade: Fail</h3>")
//     document.writeln("<h3>Remarks: Soory</h3>")
// }

// ________________________ Question No 07 _________________________

// var secretNo= 8
// var userGuess = +prompt("Enter your Guess Number from ( 1 to 10 )")

// if (userGuess === secretNo) {
//    document.writeln("<h3>Bingo! Correct answer</h3>")}
// else if (userGuess + 1 === secretNo) {
//    document.writeln("<h3>Close enough to the correct answer</h3>")}
// else if (userGuess - 1 === secretNo) {
//     document.writeln("<h3>Close enough to the correct answer</h3>")}
// else if (userGuess < secretNo) {
//     document.writeln("<h3>Your Guess is Low/h3>")}
// else if (userGuess > secretNo) {
//     document.writeln("<h3>Your Guess is High/h3>")}
// else{"Invalid Error"}

// ________________________ Question No 08 _________________________

// var number = +prompt("Enter a number");

// if (number % 3 === 0) {
//     document.writeln("<h2>The number is divisible by 3</h2>");}

// ________________________ Question No 09 _________________________

// var number = +prompt("Enter a number");

// if (number % 2 === 0) {
//     document.writeln("<h2>The number is Eve</h2>n");} 
// else {
//     document.writeln("<h2>The number is Odd</h2>");}

// ________________________ Question No 10 _________________________

// var temperature = +prompt("Enter the temperature");

// if (temperature > 40) {
//     document.writeln("<h2>It is too hot outside.</h2>");} 
// else if (temperature > 30) {
//     document.writeln("<h2>The Weather today is Normal.</h2>");} 
// else if (temperature > 20) {
//     document.writeln("<h2>Today’s Weather is cool.</h2>");} 
// else if (temperature > 10) {
//     document.writeln("<h2>OMG! Today’s weather is so Cool.</h2>");}
// else{
//     document.writeln("<h2>Imvalid Error</h2>");}

// ________________________ Question No 11 _________________________

// var num1 = +prompt("Enter first number");
// var num2 = +prompt("Enter second number");
// var operation = prompt("Enter operation (+, -, *, /, %)");

// if (operation === "+") {
//     document.writeln("<h2>Result: " + (num1 + num2) + "</h2>");}
// else if (operation === "-") {
//     document.writeln("<h2>Result: " + (num1 - num2) + "</h2>");}
// else if (operation === "*") {
//     document.writeln("<h2>Result: " + (num1 * num2) + "</h2>");}
// else if (operation === "/") {
//     document.writeln("<h2>Result: " + (num1 / num2) + "</h2>");}
// else if (operation === "%") {
//     document.writeln("<h2>Result: " + (num1 % num2) + "</h2>");}
// else{
//     document.writeln("<h2>Imvalid Error</h2>");}

// ________________________ Chapter END  __________________________

//  ________________________ Chapter No 12 to 13 ____________________

// ________________________ Question No 1 _________________________

// var input = prompt("Enter a character (number or letter)");
// var ascii = input.charCodeAt(0);

// if (ascii >= 48 && ascii <= 57) {
//     document.writeln("<h2>The input is a Number</h2>");}
// else if (ascii >= 65 && ascii <= 90) {
//     document.writeln("<h2>The input is an Uppercase Letter</h2>");}
// else if (ascii >= 97 && ascii <= 122) {
//     document.writeln("<h2>The input is a Lowercase Letter</h2>");}
// else{
//     document.writeln("<h2>Imvalid Error</h2>");}

// ________________________ Question No 2 _________________________

// var num1 = +prompt("Enter first integer");
// var num2 = +prompt("Enter second integer");

// if (num1 > num2) {
//     document.writeln("<h3>The larger number is: " + num1 + "</h3>");}
// else if (num2 > num1) {
//     document.writeln("<h3>The larger number is: " + num2 + "</h3>");}
// else {
//     document.writeln("<h3>Both numbers are equal</h3>");}

// ________________________ Question No 3 _________________________

// var number = +prompt("Enter a number");

// if (number > 0) {
//     document.writeln("<h2>The number is Positive</h2>");}
// else if (number < 0) {
//     document.writeln("<h2>The number is Negative</h2>");}
// else {
//     document.writeln("<h2>The number is Zero</h2>");}

// ________________________ Question No 4 _________________________

// var ch = prompt("Enter a character").toLowerCase();
// var result;

// if (ch === "a" || ch === "e" || ch === "i" || ch === "o" || ch === "u") {
//     result = true;
//     document.writeln("<h2>Result:"+result+"</h2>");} 
// else {
//     result = false;
//     document.writeln("<h2>Result: "+result+"</h2>");}

// ________________________ Question No 5 _________________________

// var correctPassword = "Huzaifa@pk";
// var userPassword = prompt("Enter your password");

// if (userPassword === "" || userPassword === null) {
//     document.writeln("<h2>Please enter your password</h2>");}
// else if (userPassword === correctPassword) {
//     document.writeln("<h2>Correct! The password you entered matches the original password</h2>");}
// else {
//     document.writeln("<h2>Incorrect password</h2>");}

// ________________________ Question No 6 _________________________

// var greeting;
// var hour = 13;
// if (hour < 18) {
// greeting = "Good day";}
// else{
// greeting = "Good evening";}

// document.writeln("<h2>",greeting,"</h2>")

// ________________________ Question No 7 _________________________

// let time = prompt("Enter time in 24-hour format (e.g: 1900):");
//   time = Number(time);

// if (time >= 0 && time < 1200) {
//     document.writeln("<h2>Good Morning</h2>");}
// else if (time >= 1200 && time < 1700) {
//     document.writeln("<h2>Good Afternoon</h2>");}
// else if (time >= 1700 && time < 2100) {
//     document.writeln("<h2>Good Evening</h2>");}
// else if (time >= 2100 && time <= 2359) {
//     document.writeln("<h2>Good Night</h2>");}
// else {
//     document.writeln("<h2>Invalid Time</h2>");}

// ________________________ Chapter END  __________________________

//  ________________________ Chapter No 14 to 16 ____________________

// ________________________ Question No 1 to 7 _________________________

  // 1. Empty array using literal notation
//   let studentsLiteral = [];

//   // 2. Empty array using object notation
//   let studentsObject = new Array();

//   // 3. Strings array
//   let fruits = ["Apple", "Banana", "Mango"];

//   // 4. Numbers array
//   let numbers = [10, 20, 30, 40];

//   // 5. Boolean array
//   let flags = [true, false, true];

//   // 6. Mixed array
//   let mixedArray = ["Ali", 25, true, 3.5];

//   // 7. Education qualifications in Pakistan
//   let qualifications = ["SSC","HSC","BCS","BS","BCOM","MS","M. Phil.","PhD"];

//   document.writeln("<h2>Qualifications:</h2>");
//   for (let i = 0; i < qualifications.length; i++) {
//     document.writeln((i + 1) + ") " + qualifications[i] + "<br>");}

// ________________________ Question No 8 _________________________

// var students = ["Huzaifa", "Obaid", "Shahmir"];
// var scores = [465, 410, 380];
// var totalMarks = 500;

// for (var i = 0; i < students.length; i++) {
//     var percentage = (scores[i] / totalMarks) * 100;
//     document.writeln("Score of " + students[i] + " is " + scores[i] +
//         ". Percentage: " + percentage + "%<br>");
// }

// ________________________ Question No 9 _________________________

// var colors= ["Red","Yellow","Blue","Black","Green"];
// document.writeln("Original Array: " + colors.join(", ") + "<br><br>");

// (A)

// var user1 = prompt("Enter your Color to add beggining of array: ");
// colors.unshift(user1);
// document.writeln("Updated Array: ", colors.join(", ") );

// (B)

// var user1 = prompt("Enter your Color to add End of array: ");
// colors.push(user1);
// document.writeln("Updated Array: ", colors.join(", ") );

// (C)

// var user1 = prompt("Enter your Color to add beggining of array: ");
// colors.unshift("Purple", "Orange");
// document.writeln("Updated Array: ", colors.join(", ") );

// (D)

// var user1 = prompt("Enter your Color to add beggining of array: ");
// colors.shift();
// document.writeln("Updated Array: ", colors.join(", ") );

// (E)

// var user1 = prompt("Enter your Color to add beggining of array: ");
// colors.pop();
// document.writeln("Updated Array: ", colors.join(", ") );

// (F)

// var indexAdd = prompt("Enter index to add color: ");
// var colorAdd = prompt("Enter color name: ");
// colors.splice(indexAdd, 0, colorAdd);
// document.writeln("Updated Array: ", colors.join(", ") );

// (G)

// var indexDelete = prompt("Enter index to delete color(s):");
// var countDelete = prompt("How many colors to delete?");
// colors.splice(indexDelete, countDelete);
// document.writeln("Updated Array: ", colors.join(", ") );

// ________________________ Question No 10 _________________________

// var scores = [320, 230, 480, 120];
// document.writeln("Orignal Array: ", scores,"<br>");
// scores.sort();
// document.writeln("Updated Array: ", scores);

// ________________________ Question No 11 _________________________

// var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
// var selectedCities = cities.slice(2, 4);

// document.writeln("<b>Cities list: </b>" + cities,"<br>");
// document.writeln("<b>Selected Cities list:</b> ",selectedCities);

// ________________________ Question No 12 _________________________

// var arr = ["This ", " is ", " my ", " cat"];
// var sentence = arr.join("");
// document.writeln("<b><h3>",sentence,"</h3></b>");

// ________________________ Question No 13 _________________________


// var list = [];
// list.push("Keyboard");
// list.push("Mouse");
// list.push("Printer");
// list.push("Monitor");

// document.writeln("<b>Devices: </b>",list, "<br><br>")

// document.writeln("<b>Output: </b>",list.shift(),"<br>");
// document.writeln("<b>Output: </b>",list.shift(),"<br>");
// document.writeln("<b>Output: </b>",list.shift(),"<br>");
// document.writeln("<b>Output: </b>",list.shift(),"<br>");

// ________________________ Question No 14 _________________________

// var list = [];
// list.push("Keyboard");
// list.push("Mouse");
// list.push("Printer");
// list.push("Monitor");

// document.writeln("<b>Devices: </b>",list, "<br><br>")

// document.writeln("<b>Output: </b>",list.pop() + "<br>");
// document.writeln("<b>Output: </b>",list.pop() + "<br>");
// document.writeln("<b>Output: </b>",list.pop() + "<br>");
// document.writeln("<b>Output: </b>",list.pop() + "<br>");

// ________________________ Question No 15 _________________________

// var phones = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];

// document.writeln("<select>");
// for (var i = 0; i < phones.length; i++) {
//     document.writeln("<option>" + phones[i] + "</option>");
// }
// document.writeln("</select>");

// ________________________ Chapter END  __________________________

//  ________________________ Chapter No 17 to 20 ____________________

// ________________________ Question No 1 _________________________

// var multiArray = [[], [], []];
// document.writeln("Empty Multidimensional Array created.");

// ________________________ Question No 2 _________________________

// var matrix = [
//   [0, 1, 2, 3],
//   [1, 0, 1, 2],
//   [2, 1, 0, 1]
// ];

// for (var i = 0; i < matrix.length; i++) {
//   document.write(matrix[i].join(" ") + "<br>");}

// ________________________ Question No 3 _________________________

// i=1
// for ( i; i < 11; i++){
//   document.writeln(i ,"<br>")}

// ________________________ Question No 4 _________________________

// var number = prompt("Enter table number");
// var length = prompt("Enter table length");

// document.writeln("<h2>Multiplication table of  ",number,"</h2>");
// document.writeln("<h2>Length ",length,"</h2>");

// for (var i = 1; i <= length; i++) {
//   document.writeln(number + " x " + i + " = " + (number * i) + "<br>");
// }

// ________________________ Question No 5 _________________________


// var fruits = ["apple", "banana", "mango", "orange", "strawberry"];

// for (var i = 0; i < fruits.length; i++) {
//     document.writeln("<b>",fruits[i] + "<br>");
// }
// document.writeln("<br>");
// for (var i = 0; i < fruits.length; i++) {
//     document.writeln("Element at index " + i + " is " + fruits[i] + "<br></b>");
// }

// ________________________ Question No 6 _________________________

// a) Counting
// document.writeln("Counting: ");
// for (var i = 1; i <= 15; i++) {
//   document.writeln(i + ", ");
// }
// document.writeln("<br>");

// // b) Reverse counting
// document.writeln("Reverse Counting: ");
// for (var i = 10; i >= 1; i--) {
//   document.writeln(i + ", ");
// }
// document.writeln("<br>");

// // c) Even
// document.writeln("Even: ");
// for (var i = 0; i <= 20; i += 2) {
//   document.writeln(i + ", ");
// }
// document.writeln("<br>");

// // d) Odd
// document.writeln("Odd: ");
// for (var i = 1; i < 20; i += 2) {
//   document.writeln(i + ", ");
// }
// document.writeln("<br>");

// // e) Series
// document.writeln("Series: ");
// for (var i = 2; i <= 20; i += 2) {
//   document.writeln(i + "k, ");
// }

// ________________________ Question No 7 _________________________


// var A = ["cake", "apple pie", "cookie", "chips", "patties"];

// var userInput = prompt("Welcome to ABC Bakery. What do you want to order sir/ma'am?");
// var found = false;

// for (var i = 0; i < A.length; i++) {
//     if (A[i] === userInput) {
//         document.writeln(userInput + " is <b>available</b> at index " + i + " in our bakery");
//         found = true;
//         break;
//     }
// }

// if (found === false) {
//     document.writeln("We are sorry. " + userInput + " is <b>not available</b> in our bakery");
// }

// ________________________ Question No 8 _________________________

// var A = [24, 53, 78, 91, 12];
// var largest = A[0];

// for (var i = 1; i < A.length; i++) {
//     if (A[i] > largest) {
//         largest = A[i];
//     }
// }
// document.writeln("<h4>Array items: " + A + "<br>");
// document.writeln("Largest number is: " + largest + "</h4>");


// ________________________ Question No 9 _________________________

// var A = [24, 53, 78, 91, 12];
// var smallest = A[0];
// for (var i = 1; i < A.length; i++) {
//     if (A[i] < smallest) {
//         smallest = A[i];
//     }
// }
// document.writeln("<h4>Array items:" , A,"<br>");
// document.writeln("Smallest number is: " + smallest,"</h4>");


// ________________________ Question No 10 _________________________

// for (var i = 5; i <=100; i +=5 ){
//     document.writeln(i ," , ");
// }