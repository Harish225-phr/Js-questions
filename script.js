// ============================================================================
// QUESTION 1: Basic Variable Declaration & String Concatenation
// ============================================================================
// CONCEPT: Variables (let), Data Types (string, number), String Concatenation (+)
// EXPLANATION: 
//   - 'let' keyword declares variables with block scope
//   - String concatenation joins strings using the + operator
//   - Numeric values convert to strings when concatenated
// let name = "harish";
// let lastname = "parihar";
// let age = 20;
// let fullinfo = 'my name is' + ' ' + name + ' ' + lastname + ' ' + 'my age is' + ' '  + age;
// console.log(fullinfo); // Output: my name is harish parihar my age is 20


// ============================================================================
// QUESTION 2: Template Literals (Template String)
// ============================================================================
// CONCEPT: Template Literals (backticks), String Interpolation ${}, String Methods
// EXPLANATION:
//   - Template literals use backticks (`) instead of quotes
//   - Variables are embedded using ${variable} syntax
//   - .concat() method joins strings
//   - .padStart() method pads string from the start with a character
// const templatelittrel = `my name is harish and i am form hp and my age is ${fordegit}`;
// const templatelittrel = `my name is harish and i am form hp and my age is` + ' '  + fordegit;
// const final = templatelittrel.concat(' '  + fordegit);
// let fordegit = '7878';
// let account = `my account nuber is ${fordegit.padStart(214, '*')}`; // Pads with asterisks
// console.log(account);


// ============================================================================
// QUESTION 3: Math Operations - Square of a Number
// ============================================================================
// CONCEPT: prompt() function, Arithmetic Operators (*), Type Coercion
// EXPLANATION:
//   - prompt() displays a dialog box for user input
//   - User input is returned as a string
//   - JavaScript automatically converts string to number for multiplication
//   - result * result calculates the square
// const result = prompt("Enter a value"); // Gets user input
// const output = result * result; // Multiplies the number by itself
// console.log(output);


// ============================================================================
// QUESTION 4: Random Number Between Min & Max
// ============================================================================
// CONCEPT: Math.random(), Math.floor(), Range Calculation
// EXPLANATION:
//   - Math.random() generates a decimal between 0 and 1 (excluding 1)
//   - (max - min + 1) calculates the range of numbers
//   - Math.floor() rounds down to nearest integer
//   - Adding 'min' shifts the range to the desired starting point
// const min = 20;
// const max = 30;
// let value = Math.floor(Math.random() * (max - min + 1)) + min; // Random between 20-30
// console.log(value);


// ============================================================================
// QUESTION 5: Conditional Statements - Age Based Classification
// ============================================================================
// CONCEPT: if-else if-else, Logical Operators (&&), Ternary Operator (?:), String Length
// EXPLANATION:
//   - Ternary operator: condition ? true_value : false_value
//   - if statement checks a condition
//   - else if adds multiple conditions
//   - && (AND) means both conditions must be true
//   - .length property returns string/array length
// let userName ="harisha";
// let age = 20;
// let gender = "male";
// let checkthegender =  gender === "male" ? "boy" : "girl"; // Ternary operator
// console.log(`Name = ${userName}`);
// console.log(`Age = ${age}`);
// console.log(`Gender = ${gender}`);
// if(age >= 1 && age <= 18){console.log(`${userName} is a school professional and ${checkthegender}`)}
// else if(age > 18 && age <= 25){console.log(`${userName} is a colleage professional and ${checkthegender}`)
// if(age > 24){console.log("user is aged")}
//  else (console.log("user is not aged"))
// if(userName.length < 5){console.log("username length is  5")}
// else{console.log("username is less big by 5")} 
// }
// else if(age > 26 && age <= 45){console.log(`${userName} is a working professional and ${checkthegender}`)}
// else if(age > 46 && age <= 90){console.log(`${userName} is a retire professional and ${checkthegender}`)}


// ============================================================================
// QUESTION 6: Switch Statement - Day Number
// ============================================================================
// CONCEPT: switch-case statement, break keyword, default clause
// EXPLANATION:
//   - switch evaluates expression against multiple cases
//   - Each case represents a specific value to match
//   - break prevents 'fall-through' to next case
//   - default handles cases not matched (like if-else)
// const dayNumber = 7;
// switch (dayNumber){
//      case 0:
//         console.log("today is sunday")
//         break // Prevents executing next cases
//      case 1:
//         console.log("today is monday")
//         break
//      case 2:
//         console.log("today is tuesday")
//         break
//      case 3:
//         console.log("today is wednesday")
//         break
//      case 4:
//         console.log("today is thursday")
//         break
//      case 5:
//         console.log("today is friday")
//         break
//      case 6:
//         console.log("today is saturday")
//         break
//      case 7:
//         console.log("today is sunday")
//         break
//     default:
//     (console.log("enter a valid number")) // Executes if no case matches
// }


// ============================================================================
// QUESTION 7: Switch with Condition - Age Group Classification
// ============================================================================
// CONCEPT: switch(true) Pattern, Logical Operators (&&), Comparison Operators
// EXPLANATION:
//   - switch(true) allows checking conditions instead of just values
//   - Each case evaluates a boolean expression
//   - First matching case executes
//   - && (AND) operator requires both conditions to be true
// const userName = "harish";
// const age = 20;
// switch(true){
//     case (age >= 0 && age <= 4): // Condition: age between 0-4
//         console.log(`${userName} in kid`);
//         break
//     case (age >= 5 && age <= 10): // Condition: age between 5-10
//         console.log(`${userName} harish in primary school`)
//         break
//     case (age >= 11 && age <= 18):
//         console.log(`${userName} harish in senior school`)
//         break
//     case (age >= 14 && age <= 24):
//         console.log(`${userName} in colleage`)
//         break
//     case (age >= 25 && age <= 35):
//         console.log(`${userName} in job`)
//         break
//     case (age >= 36 && age <= 45):
//         console.log(`${userName} in retire`)
//         break
//     default:
//         console.log("enter a vlaid age")
// }


// ============================================================================
// QUESTION 8: Switch Statement - Grade to Marks Conversion
// ============================================================================
// CONCEPT: String Comparison in switch, Case Sensitivity, break Statement
// EXPLANATION:
//   - switch compares strings with === operator (case-sensitive)
//   - "a" and "A" are different strings
//   - break exits the switch block after matching case
//   - Without break, execution continues to next cases (fall-through)
// const yourGrade = prompt("enter your grade"); // Gets user input
// switch(yourGrade){
// case "a": // String comparison
//     console.log("your marks is 95%")
//     break
// case "b":
//     console.log("your marks is 90%")
//     break
// case "c":
//     console.log("your marks is 80%")
//     break
// case "d":
//     console.log("your marks is 70%")
//     break
// case "e":
//     console.log("your marks is 60%")
//     break
// default: 
//     console.log("you are fail")
// }


// ============================================================================
// QUESTION 9: Ternary Operator - Gender Based Pronoun
// ============================================================================
// CONCEPT: Ternary Operator (?:), Conditional Expression
// EXPLANATION:
//   - Ternary operator: condition ? valueIfTrue : valueIfFalse
//   - Shorthand for if-else statements
//   - Returns one of two values based on condition
//   - More concise than if-else for simple decisions
// const yourGender = prompt("Enter your gender");
// const checkGender = yourGender == "male" ? "he" : "she"; // If male? 'he' : 'she'
// console.log(`${checkGender} is good `);


// ============================================================================
// QUESTION 10: FizzBuzz Problem
// ============================================================================
// CONCEPT: Modulo Operator (%), Logical Operators (&&, ||), if-else if
// EXPLANATION:
//   - % (modulo) returns remainder after division
//   - number % 3 == 0 means number is divisible by 3
//   - && (AND) checks both conditions
//   - Order matters: check both divisible first, then individual conditions
// let number = prompt("Enter a number");
// if (number % 3 == 0 && number % 5 == 0) { // Divisible by both 3 and 5
//   console.log("FizzBuzz");
// } else if(number % 3 == 0) { // Divisible by 3 only
//   console.log("Fizz");
// }
//  else if(number % 5 == 0) { // Divisible by 5 only
//   console.log("Buzz");
// }


// ============================================================================
// QUESTION 11: Array Methods - pop(), push(), shift(), unshift()
// ============================================================================
// CONCEPT: Array Methods, Mutating Arrays, End/Start Operations
// EXPLANATION:
//   - pop() removes & returns last element, modifies array
//   - push() adds element at end, returns new length
//   - shift() removes & returns first element
//   - unshift() adds element at start, returns new length
//   - All these methods mutate the original array
// let numbers = [1,2,3,4,5,6]
// numbers.pop(); // Removes 6: [1,2,3,4,5]
// numbers.push(89); // Adds 89 at end: [1,2,3,4,5,89]
// numbers.shift(); // Removes 1 from start: [2,3,4,5,89]
// numbers.unshift(); // Adds element at start
// console.log(numbers)


// ============================================================================
// QUESTION 12: Object Reference vs Copy (Direct Assignment)
// ============================================================================
// CONCEPT: Reference Types, Object Aliasing, Memory
// EXPLANATION:
//   - Objects are reference types (not copied by value)
//   - user2 = user1 creates reference to same object, not a copy
//   - Changes to user2 affect user1 (same memory location)
//   - Both variables point to the same object in memory
// let user1 = {name : "harish"};
// let user2 = user1; // user2 references same object as user1
// user2.name = "shivani"; // Changes the shared object
// console.log("user1", user1) // Output: {name: "shivani"} - Changed!
// console.log("user2", user2) // Output: {name: "shivani"}


// ============================================================================
// QUESTION 13: Object Shallow Copy using Object.assign()
// ============================================================================
// CONCEPT: Object.assign(), Shallow Copy, Independent Objects
// EXPLANATION:
//   - Object.assign(target, source) copies properties from source to target
//   - Creates a new object with copied properties
//   - Changes to copy don't affect original
//   - Only shallow copy (nested objects still reference same)
// let user1 = {name : "harish"};
// let user2 = {};
// Object.assign(user2, user1); // Copies user1 properties into user2
// user2.name = "shivani"; // Changes only user2
// console.log("user1", user1) // Output: {name: "harish"} - Unchanged
// console.log("user2", user2) // Output: {name: "shivani"}


// ============================================================================
// QUESTION 14: Array Reference vs Copy
// ============================================================================
// CONCEPT: Array Reference Type, Aliasing, Same Memory Location
// EXPLANATION:
//   - Arrays are reference types like objects
//   - myFruit = fruit creates reference, not a copy
//   - Modifying myFruit[0] affects fruit too
//   - Both variables point to same array in memory
// let fruit = ["mango", "banana", "apple", "grapes", "litchi"];
// let myFruit = fruit; // myFruit references same array
// myFruit[0] = "orange"; // Changes the shared array
// console.log(myFruit) // Output: ["orange", "banana", "apple", "grapes", "litchi"]
// console.log(fruit) // Output: ["orange", "banana", "apple", "grapes", "litchi"] - Also changed!

// ============================================================================
// QUESTION 15: Exponentiation Operator (**)
// ============================================================================
// CONCEPT: Exponentiation Operator (**), Power Calculation
// EXPLANATION:
//   - ** operator raises left operand to power of right operand
//   - Equivalent to Math.pow()
//   - value **= 50 means value = value ** 50
// let value = 59;
// value **= 50 // value = value ** 50
// value **= 50
// value **= 50
// value **= 50
// console.log(value); // Very large number! // Very large number!

// ============================================================================
// QUESTION 16: While Loop
// ============================================================================
// CONCEPT: while Loop, Loop Condition, Increment Operator (++)
// EXPLANATION:
//   - while loop repeats as long as condition is true
//   - Condition checked before each iteration
//   - ++ increments value by 1 (number++ is same as number = number + 1)
//   - Without increment, loop runs infinitely
// let number = 1;
// while(number <= 100){ // Loop while number is 100 or less
//     console.log(number);
//     number++ // Increment by 1 each iteration
// } // Prints 1 to 100

// ============================================================================
// QUESTION 17: Function - Add Two Numbers
// ============================================================================
// CONCEPT: Function Declaration, Parameters, return Statement
// EXPLANATION:
//   - function keyword declares a function
//   - Parameters (num1, num2) are inputs to function
//   - Variables declared inside function have local scope
//   - return statement exits function and returns a value
//   - Function can be called with () operator
// function addTwonumber (num1, num2){
//  let sub = num1 + num2 
//  console.log(sub)
//  return sub; // Returns the sum
// }

// Simplified version:
// function addTwonumber (num1, num2){
//  return num1 + num2 ; // Direct return
// }
// addTwonumber(10,20); // Function call with arguments // Function call with arguments

// ============================================================================
// QUESTION 18: Filter Method - Months containing 'M'
// ============================================================================
// CONCEPT: Array.filter(), Arrow Functions, String Methods (toLowerCase, includes)
// EXPLANATION:
//   - filter() returns new array with elements passing test
//   - Arrow function (=>) is shorthand for function
//   - toLocaleLowerCase() converts string to lowercase
//   - includes() checks if string contains substring
//   - filter() doesn't modify original array
// const month = ["jan", "feb","Mar","apr","may","jaaaaaun"];
// const check = month.filter((months) => { // Arrow function with filter
//   return months.toLocaleLowerCase().includes("m"); // Check if contains 'm'
// }) // Returns months with 'm': ["Mar", "may", "jaaaaaun"]

// debugger // Debugger statement - pauses execution // Debugger statement - pauses execution

// ============================================================================
// QUESTION 19: Filter Method - Even Numbers
// ============================================================================
// CONCEPT: Array.filter(), Callback Parameters (value, index), Modulo Operator
// EXPLANATION:
//   - filter() callback receives (element, index, array)
//   - value % 2 === 0 checks if number is even
//   - Even numbers have remainder 0 when divided by 2
//   - Logs index and value of each even number
// const nums = [1, 2, 3, 4, 5];
// const check = nums.filter((value, i) => { // i is index parameter
//  if(value % 2 === 0){ // Check if even
//     console.log(i , value); // Log index and value
//  }
// }) // Prints: 1 2, 3 4

// ============================================================================
// QUESTION 20: For...of Loop - Iterate Array Elements
// ============================================================================
// CONCEPT: for...of Loop, Iteration, Comparison Operators
// EXPLANATION:
//   - for...of iterates over array values (not indices like for loop)
//   - Syntax: for(variable of array) { }
//   - word === word always true (comparing variable to itself)
//   - Used to access array elements directly
// let name = "harish"
// let name2 = "shivani"
// const words = ["apple", "banana", "apple", "orange", "banana"];
// for(word of words){ // Iterate each word in array
//     if(word === word){ // Always true (comparing to itself)
//         console.log(word) // Prints each word
//     }
// }

// ============================================================================
// QUESTION 21: Spread Operator & Rest Parameters (...)
// ============================================================================
// CONCEPT: Spread Operator (...), Rest Parameters, Array Unpacking
// EXPLANATION:
//   - ... (spread) unpacks array into individual arguments
//   - ... (rest) collects remaining arguments into array
//   - Rest parameter must be last parameter
//   - nums(...num) spreads array elements as separate arguments
// let num = [1,2,3,4];
// function nums(a, b, ...numss){ // a, b first 2 params, ...numss collects rest
//     console.log(a,b) // Output: 1 2
//     console.log(numss) // Output: [3, 4]
// }
// nums(...num); // Spreads [1,2,3,4] as separate arguments // Spreads [1,2,3,4] as separate arguments

// ============================================================================
// QUESTION 22: DOM Manipulation - Event Listener
// ============================================================================
// CONCEPT: DOM Selection (getElementById), Event Listeners, Arrow Functions
// EXPLANATION:
//   - document.getElementById() selects HTML element by id
//   - addEventListener() attaches event handler to element
//   - 'click' event fires when element is clicked
//   - Arrow function executes when event occurs
//   - innerText property sets/gets text content of element
// const name = document.getElementById('baby-name'); // Select element
// const namech = document.getElementById('change-name'); // Select button
// namech.addEventListener("click", () => { // Listen for click event
//     name.innerText = "sibdi"; // Change text content
// }) // When clicked, name text changes to "sibdi"

// let imggg = document.querySelectorAll('#baby-image'); // Select all matching elements // Select all matching elements

// ============================================================================
// QUESTION 23: String Methods - indexOf() & slice() for Email Parsing
// ============================================================================
// CONCEPT: String.indexOf(), String.slice(), Email Parsing Logic
// EXPLANATION:
//   - indexOf() returns index of first occurrence of substring
//   - Returns -1 if substring not found
//   - slice(start, end) extracts portion of string
//   - slice(0, index) gets characters from start to index
//   - slice(index) gets characters from index to end
// const emailme = 'shi@hgmail.com'
// console.log(emailme)
// function emailMark(email){
//     let oneStep = email.indexOf('@') // Find @ position
//     console.log("ye mila 1 index @ ka ===", oneStep); // Output: 3

//     let userName = email.slice(0, oneStep); // Get 'shi'
//     console.log("ye kata hmne naam ===", userName); // Output: shi

//     let domain = email.slice(oneStep); // Get '@hgmail.com'
//     console.log("ye kata hmne domain ===", domain); // Output: @hgmail.com

//     let firstChar = userName[0];
//     console.log("pehla char ===", firstChar)

//     let LastChar = userName[userName.length - 1];
//     console.log("pehla char ===", LastChar)

//     let star = "*".repeat(userName.length - 2)
//     console.log(star);

//     return firstChar + star + LastChar + domain;
    
// } 

// console.log(emailMark(emailme));

// const accc = document.querySelectorAll('a'); // Select all <a> (anchor/link) elements

// // for(let i = 0; i < accc.length; i++){ // Traditional for loop with index
// //     accc[i].style.color = 'red'; // Access element via index and change color
// // }

// for(let acc of accc){ // for...of loop: iterate each link element
//     acc.style.color = 'green'; // Set text color to green
//     acc.style.textDecoration = 'none' // Remove text decoration (underline)
//     acc.style.fontWeight = '900' // Set font weight to 900 (very bold)
// }

// const container = document.querySelector('.container'); // Select element with class="container"
// const card = document.querySelector('.card'); // Select element with class="card"




// // for(let i = 0; i <= 100; i++){
// // const cloneee = container.appendChild(card.cloneNode());
// // cloneee.innerText = i;
// // }


// const div = document.createElement('div');
// const para = document.createElement('p');


// // append use karke text add karo
//  div.append("harish")

// appendChild use karke ek p tag add karo

// const listSave = document.querySelector('list-item');

// let listGet = prompt("Enter")

// listSave.innerText(listGet)

// const divv = document.querySelector('.card')


// for( let i = 0; i < 10; i++){
// const imgCreate = document.createElement('img');
// imgCreate.src =  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${i}.png`
// divv.append([i], imgCreate)
// }

// const pathe = document.querySelector("body > div > img:nth-child(6)")

// pathe.remove();

// const acces = document.querySelector('#name-heading');
// const access1 = document.querySelector('#name-heading2')

// acces.addEventListener("click" , sayHI) 
// acces.addEventListener("click" , sayHI2) 



// function sayHI(){
//   access1.innerText = "love";
//   console.log('love')
// }


// function sayHI2(){
//   console.log('mine')
//     access1.innerText = "Mine";
// }


// const btnnn = document.querySelector('.add-card-btn')
// const containerr = document.querySelector('.container')


// function clickAdd (){
//     const createp = document.createElement('p');
//     console.log(createp)
//     createp.innerText = "Hello, I am created using JavaScript"
//     containerr.append(createp)
// }


// btnnn.addEventListener("click", clickAdd)



// const cardList = document.querySelector('.card-list')
// const itesmList = document.querySelector('.items')
// const removeList = document.querySelector('.remove-card-btn')


//     const creitesmListatep = itesmList.cloneNode();
//     console.log(creitesmListatep)
//     creitesmListatep.innerText = "Hello, I am created using JavaScript"
//     cardList.append(creitesmListatep)


//     function removeITem(){
//     itesmList.remove();
//     creitesmListatep.remove();
//     }

//     removeList.addEventListener("click", removeITem)



// const ullll = document.querySelector('.card-list');
// const creteli = document.querySelector('.list-item');
// const taskinput = document.querySelector('.task-input');
// const addList = document.querySelector('.add-task-btn');

// function createTask() {
//     const clonli = creteli.cloneNode(true);

//     clonli.textContent = taskinput.value;

//     const deleteBtn = document.createElement('button');
//     deleteBtn.classList.add('delete-btn');
//     deleteBtn.textContent = "Delete";

//     deleteBtn.addEventListener("click", () => {
//         clonli.remove();
//     });

//     clonli.appendChild(deleteBtn);
//     ullll.appendChild(clonli);

//     taskinput.value = "";
// }

// addList.addEventListener("click", createTask);


// const accessBtn = document.querySelector('.btn');

// accessBtn.classList.add('.btn')

// function clikprint(){
//     console.log("Button X clicked")
// }

// accessBtn.addEventListener("click", clikprint)
// accessBtn.addEventListener("mouseover", clikprint)
// accessBtn.addEventListener("mousecenter", clikprint)
// accessBtn.addEventListener("mouseout", clikprint)



// const container = document.querySelector('.containerr');
// const card = document.querySelector('.card');
// const Addcard = document.querySelector('.add-card-btn');


// let i = 1;

// Addcard.addEventListener("click", () => {
// const cloneCard = card.cloneNode();
// container.appendChild(cloneCard);
// cloneCard.innerText = i++;
// })

// container.addEventListener("click", (e) => {
//  if(e.target != container){
//     e.target.remove();
//  }
// })

// document.getElementById("parent").addEventListener("click", () => {
//   console.log("Parent clicked");
// }, true);

// document.getElementById("child").addEventListener("click", () => {
//   console.log("Child clicked");
// }, true);


// let cont = document.querySelector("#card-list");
// let llii = document.querySelector("#card");


// function copynode (textt) {
// let copyof = llii.cloneNode();
// copyof.innText = textt;
// ulll.appendChild(copyof)    
// };

// copynode("harish");



// let body = document.querySelector('body')
// let div = document.createElement('div');
// let ul = document.createElement('ul');
// let li = document.createElement('li');

// div.setAttribute("class", "conatiner");
// ul.setAttribute("class", "ul-list");
// li.setAttribute("class", "li-items");

// function addLiItems(item){
//  let copyLi = li.cloneNode();
//  copyLi.innerText = item;
//  return body.appendChild(copyLi);
// }
// addLiItems("shivani")


// const inputName = document.querySelector('#name');sapan
// const sapann = document.querySelector('#sapan');


// sapann.innerText = localStorage.getItem('name')

// const nameee = document.querySelector('#name');
// const spannn = document.querySelector('#span');




// nameee.addEventListener('input', (e) =>{
//   let inputText = localStorage.setItem("name", e.target.value);
// spannn.innerText = localStorage.getItem('name')

// })


// console.log("name my hobby is coding")

// console.log(45 * 2 - 10)

// const firstName = "harish"

// const lastName = "parihar";

// console.log(firstName.concat(lastName))
// let ddd = new Date();
// console.log(ddd.getFullYear())

// let name = "harish"
// console.log(name)
// name= "shivani"

// console.error("hhh")

// console.log(Math.pow(12, 2))

//  console.log(typeof true)

// let age = 21;

// if(age > 18){
//     console.log(age)
// }

// console.log(100 / 0)

// let name = "hariss";

// console.log(name)

// const valuePi = Math.PI;

// console.log(valuePi)

// let name ="harsih";
// name = "shivani";

// console.log(name)

// console.log(typeof null)

// let name = "25";

// console.log(typeof name)

// console.log(typeof Boolean).

// console.log(typeof string)
// console.log(typeof number)
// console.log(typeof Boolean)

// let name;
// console.log(name)

// let name = undefined;
// console.log(name)

// const array = [1,2,3];

// array = [2]


// for(let i = 0; i <= 50; i++){
//     console.log(i)
// }

// let i = 1

// while (i <= 50){
//  console.log(i)
//  i++;
// }

// let i = 1;
// let sum = 0;
// while(i <= 10){
//   console.log(sum += i)
//   i++
// }

// const char = "JavaScript";

// for(ch of char){
//     console.log(ch)
// }


// for(let i = 1; i <= 20; i++){
//     if(i % 2 === 0){
//         console.log(i, "skip value");
//     }else{
//         console.log(i)
//     }
// }

// let i = 5;

// do{
//     console.log(i);
//     i--;
// }
// while(i >= 1

// let facts = 1

// for(let i = 5; i > 0; i--){
//    facts = facts * i ;
// }
//    console.log(facts);  


// let aaray = [1,2,3,4];

// for(let i = aaray.length; i > 0; i--){
//    console.log([i])
// }

// const openPop = document.querySelector(".popUP")
// const openIt = document.querySelector(".openIt");
// const closeIt = document.querySelector(".close");



// openIt.addEventListener("click", () => {
//    openPop.classList.add("open")
// })
// closeIt.addEventListener("click", () => {
//    openPop.classList.remove("open")
// })


// let i = 0;
// while( i <= 100){
//   if(i % 5 === 0){
//   console.log(i)
//   }
//   i++;
// }

// let object = {
//    name: "harish",
//    age: 90,
//    address: "solan"
// }

// for(obj in object){
//    console.log(obj)
// }

// let array = ["sshi","hfdj","jfksdj"];

// console.log(array)

// let array = ["sshi","hfdj","jfksdj"];

// console.log(array[2])

// let array = ["sshi","hfdj","jfksdj"];

// array.unshift("jkjkj","jkjkjkjkjkjkj")
// console.log(array)

// let array = ["sshi","hfdj","jfksdj"];
// array.pop()
// console.log(array)

// let array = ["sshi","hfdj","jfksdj"];

// console.log(array.slice(3));

// let array = [1,2,3,4];

// console.log(array.indexOf(4));

// let arra = ["harsih", "shivani"]

// console.log(arra.includes("harsih"))


// let arr1 = [1,2]
// let arr2 = [3,4]

// console.log(arr1.concat(arr2))

// let numn = [5, 2, 9, 1];

// console.log(numn.sort())

// let aarry = [1,2,3,4,4]
//   let copy = [...aarry]

//   console.log(copy)


// function checkEvenOdd(number) {
//      if(number % 2 === 0){
//       console.log("even")
//      }else{
//       console.log("odd")
//      }
// }


// checkEvenOdd(2)


// function calcultRadius(radius){
//   let pow = Math.PI * Math.pow(radius, 2);
//   console.log(pow);
// }

// calcultRadius(10);

// function sumOfArray(arr){
// var sum = 0;
// arr.forEach(function(v){
//    sum = sum + v;
// })
// return sum;
// }

// sumOfArray(2,2)

// function checkss(stringg, char){
// return stringg.startsWith(char)
// }
// checkss("harish" , "h");



// function bigNum(a,b){
//      if(a > b){
//       return a
//      }else{
//       return b
//      }
// }

// function factc(numn){
//    let sum = 1;
//    for(let i = numn; i > 0; i--){
//       sum = sum * i
//       console.log(sum)
//    }

// }

// factc(5)


// function revece(string){
//  return string.split("").reverse("").join("")
// }

// function revece(bigNUm){
// let max = 0;
// for(let i = 0; i < bigNUm.length; i++){
//    if(bigNUm[i] > bigNUm[max] ){
//       max = i;
//    } 
// }
// return bigNUm(max);
// }


// generateIMg.addEventListener("click", () => {
// fetch('https://dog.ceo/api/breeds/image/random')
//     .then((res) => res.json())
//     .then((json) => {
//    let imgeELe =  document.createElement('img')
//     imgeELe.src = json.message
//     body.appendChild(imgeELe)
//     })

// })
// let generateIMg = document.querySelector('.generateIMg');
// let body = document.querySelector('body');


// generateIMg.addEventListener("click", () =>{
//     const xhr = new XMLHttpRequest()
//     xhr.responseType = "json"
//     console.log(xhr);
//     xhr.open("GET", 'https://dog.ceo/api/breeds/image/random')
//     xhr.send();
//     xhr.addEventListener('load', () => {
//     let imgeELe =  document.createElement('img')
//     imgeELe.src = xhr.response.message
//     body.appendChild(imgeELe)
//     })
// // })
// function test(){
//    console.log("A");
//    console.log("B");
// }

// test();
// console.log("C");


// let countt = document.querySelector(".count");
// let countvalue = document.querySelector(".countvalue");

// let count = localStorage.getItem("count")
// countvalue.innerText = count
// countt.addEventListener("click", () => {
//    countvalue.innerText = ++count
//    localStorage.setItem("count", count)
// })

// let name = document.querySelector("#name");  
// let number = document.querySelector("#number");
// let address = document.querySelector("#address");
// let nameget = document.querySelector(".nameget")
// let numberget = document.querySelector(".numberget")
// let addressget = document.querySelector(".addressget")


// let submit = document.querySelector(".submit");
// let data = JSON.parse(localStorage.getItem("userinfo1"));

//   nameget.innerText = data.name
//   numberget.innerText = data.number
//   addressget.innerText = data.address


// submit.addEventListener("click", (e) => {
//     let obj = {
//    name : name.value,
//    number : number.value,
//    address : address.value
//    }
//    localStorage.setItem("userinfo1", JSON.stringify(obj))
// console.log(obj)

// })

// const bodyElement = document.querySelector('body')
// const trelemnt = document.querySelector('.tableHeading')
// const tableData = document.querySelector('.tableData')




// function makexmhthhpRequ (method, url, callback){
// const xhr = new XMLHttpRequest(method, url)
// xhr.responseType = 'json'
// xhr.addEventListener('load', () => {
//  callback(xhr.response)
// })
// xhr.open(method, url)
// xhr.send()
// }

// makexmhthhpRequ('GET', 'https://dummyjson.com/users', (user) => {
// console.log(user.users[0]);
//  makexmhthhpRequ('GET', `https://dummyjson.com/posts/user/${user.users[0].id}`, (userkiid) => {
// console.log(userkiid.posts[0].id);
//  makexmhthhpRequ('GET', `https://dummyjson.com/comments/post/${userkiid.posts[0].id}`, (userkicomment) => {
// console.log(userkicomment);
//  })
//  })
// });


// const body = document.querySelector('body');

// const changeColor = document.querySelector('.changeColor');

// changeColor.addEventListener("click", () =>{
//   if(body.style.backgroundColor === "white"){
//   body.style.backgroundColor = "black"
//   } 
//   else if(body.style.backgroundColor = "black"){
//   body.style.backgroundColor = "white"
//   }
// })


// const continer = document.querySelector('.continer');


// fetch('https://jsonplaceholder.typicode.com/users')
//     .then((res) => res.json())
//     .then((res) => {
//       console.log(res)
//      for(let i = 0; i < res.length; i++){
//     let heading = document.createElement("h1")
//     heading.innerText = res[i].name;
//       continer.appendChild(heading)
//      }
//     })

// let btnCheck = document.querySelector(".btn");
// let btnReject = document.querySelector(".btnn");



// const p = new Promise((resolve, reject) => {
// btnCheck.addEventListener("click", () => {
//     resolve("Harish")
//     console.log(p)
// })
// btnReject.addEventListener("click", () => {
//     reject("shivani")
//     console.log(p)
// })
// })

// p.then(() => {
//     console.log("haary bhai")
// })
// p.catch(() => {
//     console.log("catch  hua bhai")
// })
// p.finally(() => {
//     console.log("finally hua bhai")
// })



// function makexmhthhpRequ (method, url){
// const xhr = new XMLHttpRequest(method, url)
// xhr.responseType = 'json'

// let p = new Promise((reslove, reject) => {
// xhr.addEventListener('load', () => {
//  reslove(xhr.response)
// })
// xhr.addEventListener('error', () => {
//  reject('ye ni hoga')
// })
// xhr.open(method, url)
// xhr.send()
// })
// return p 
// }

// makexmhthhpRequ('GET', 'https://dummyjson.com/userss')
//     .then((user)=> { makexmhthhpRequ('GET', `https://dummyjson.com/posts/user/${user.users[0].id}`)})
//     .then((post) => { makexmhthhpRequ('GET', `https://dummyjson.com/comments/post/${post.posts[0].id}`)})
//     .then((comments) => { console.log(comments)})


// fetch('https://dummyjson.com/users',{

// })
// .then((res) => res.json())
// .then((data) =>{
//     console.log(data)
//     return fetch(`https://dummyjson.com/post/user/${data.users[0].id}`).then((res => res.json()))
// }).then((post) =>{
//     console.log(post)
//     return fetch(`https://dummyjson.com/comments/post/${post.posts[0].id}`).then((res => res.json()))
// }).then((commnets) =>{
//     console.log(commnets)
// })


// function makeRequest(url, dalomethod){
// fetch(url, {
//     method: dalomethod,
//     headers: {'Content-Type' : 'application/json'},
//     body: JSON.stringify({
//         title : 'Harish Parihar'
//     })
// })
// }

// makeRequest('https://dummyjson.com/userss', 'GET')

// convert it to promise
// loginUser(function(username){
//   getPosts(username, function(posts){
//     getComments(posts[0], function(comments){
//       console.log(comments);
//     });
//   });
// });

// const p1 = Promise.resolve("A");
// const p2 = Promise.reject("Error");
// const p3 = Promise.resolve("C");

// Promise.all([p1, p2, p3])
//   .then(console.log)
//   .catch(console.log);

// async function foo() {
//   console.log("A");

//   await Promise.resolve();

//   console.log("B");
// }

// console.log("C");

// foo();

// console.log("D");





// async function letsPrint() {
//  return new Promise((reslove) => {
// setTimeout(() => {
//   reslove("Hello World")
// }, 2000)
//  })
// }

// letsPrint().then((data) => {
//   console.log(data)
// })


// import {data} from './data.js'
// import {user} from './user.js'
// import a from './pre.js'

// console.log(data)
// console.log(user)
// console.log(a)



// function
// function createUser(name, surname, ageYear){
//     this.name = name
//     this.surname = surname
//     this.ageYear = ageYear  
// }

// createUser.prototype.getBirthyear = function(){
//     return new Date().getFullYear() - this.ageYear
// }

// let user1 = new createUser("harish", "parihar", 21)
// let user2 = new createUser("shvani", "grewal", 22)  

// console.log(user2.getBirthyear)  

// class


// class getUser {
//     constructor(a,b,c){
//       this.first = a
//       this.second = b
//       this.age = c
//     }
//     getFullyear(){
//         return new Date().getFullYear() - this.age
//     }
//     getFullName(){
//         return this.first + " " + this.second
//     }
// }




// let user2 = new getUser("harish", "pariahr", 21)
// let user3 = new getUser("harish", "pariahr", 21)
// let user4 = new getUser("harish", "pariahr", 21)
// let user5 = new getUser("harish", "pariahr", 21)
// let user6 = new getUser("harish", "pariahr", 21)
// let user7 = new getUser("harish", "pariahr", 21)
// let user8 = new getUser("harish", "pariahr", 21)
// let user9 = new getUser("harish", "pariahr", 21)

// console.log(
//  new getUser("harish", "pariahr", 21)

// )
// function Person(name) {
//   this.name = name;

//   return {
//     age: 20
//   };
// }

// const p = new Person("Aman");

// console.log(p);

// factory funcation
// function getInfo(name, salary){
//     return {
//         name : name,
//         salary : salary,

//         increaseSalary(amount){
//             this.salary+= amount
//         }
//     }
// }



// constrister funcation
// class  yeFunction {
// BankAccount(){
//   this.car = car;
//   this.brand = brand;
//   this.model = model;
//     }
// }


// let promtNumber = parseInt(prompt("enter a num"))

// if(promtNumber % 2 === 0){
//     console.log("even")
// }else{
//     console.log("odd")
// }

// let number1 = 299900;
// let number2 = 30000;
// let number3 = 40000;


// if(number1 > number2 && number1 > number3){
//  console.log("big num", number1)
// }else if (number2 > number1 && number2 > number3){
//     console.log("big num",number2)
// }else if(number3 > number1 && number3 > number2){
//     console.log("big num",number3)
// }


// let number = 1234;

// let rev = number.toString().split("").reverse("").join("");
// console.log(rev)


// let name = "madam"

// let rev = name.split("").reverse("").join("");

// if(rev === name){
//     console.log("palindrome", true)
// }else{
//     console.log("palindrome", false)  
// }

// let digit = 1245;

// let cnt = digit.toString().split("")
// console.log(cnt.length)


// let numberr = parseInt(prompt("Enter a number"));

// for(let i = 1; i <= 10; i++){
//     console.log(numberr * i)
// }

// let number = 123
// let sum = 0

// let lenghthh =  number.toString().split("");
// for(let i = 0; i < lenghthh.length; i++){
//     sum = sum + Number(lenghthh[i])
//     console.log(sum)
// }



// let number = 5;
// let fact = 1;

// for(let i = 5; i > 0; i--){
//    console.log(fact *= i) 
// }

// let nuber = 9

// if(nuber % 3 === 0 && nuber % nuber === 0){
//     console.log("prime number")
// }else{
//     console.log("not prime")
// }

// let num= [3,7,2,9]

// let maxx =  Math.max(...num);
// console.log(maxx)  



// function getUser(firstName, lasteName, age){
//     const user = {
//         firstName,
//         lasteName,
//         age,
//         getAge = getUser.commonMethod.getAgeYear
//     }
//     return user;
// }
// getUser.commonMethod = {
//  getAgeYear() {
//     return new Date().getFullYear() - this.age
// }
// }

// const user1 = getUser("harish", "shivani", 20);
// const user2 = getUser("shivani", "harish", 22);


// function getUser(firstName, lasteName, age){
//         this.firstName = firstName,
//         this.lasteName = lasteName,
//         this.age = age
// }

// getUser.prototype.getAgeYear = function(){
//     return new Date().getFullYear() - this.age
// }
// getUser.prototype.getFullName = function(){
//     return this.firstName + " " + this.lasteName
// }

// const user1 = new getUser("harish", "shivani", 20);
// const user2 = new getUser("shivani", "harish", 22);


// class getUser {
//     constructor (a,b,c){
//        this.firstName  = a
//        this.lasteName = b
//        this.age = c
//     }
//    getBirthYear(){
//     return new Date().getFullYear() - this.age
//    }
//     getFullName(){
//      return this.firstName + " " + this.lasteName
//    }
// }

// const user1 = new getUser("hairsh", "shivani", 23)


// class counter {
//   constructor(count) {
//     this.count = count;
//    }
//   increment() {
//   console.log(this.count++) 
//    }
//   decrement() {
//   console.log( this.count--)
//    }
//   }


// const cou = new counter(70);
// cou.decrement();


// console.log(typeof NaN);


// class CreateUser{
//     #age
//     constructor(firstName, lastName, age){
//       this.firstName = firstName,
//       this.lastName = lastName,
//       this.#age = age
//     }
//     static {
//         console.log(this) 
//     }
//     #love = "love"
//     getBirthYear(){
//         return new Date().getFullYear() - this.age;
//     }
//     getFullName(){
//         return this.firstName + " " + this.lastName
//     }
// }

// const user1 = new CreateUser("harish", "shivani", 21);
// const user2 = new CreateUser("shivani", "harish", 22);

// const bbay = {
//     name : "shivani",
//     ['#age'] : 22
// }


// const user =  {
//     firstName : "harish",
//     lastName : "shivani",
//     age : 20,
//     get fullName(){
//     return  `${this.firstName} love ${this.lastName}`
//     },
//     set fullName(value){
//     const splited = value.split(' ');
//     this.firstName = splited[0];
//     this.lastName = splited[1]
//     }
// }

// class User{
//     constructor(firstName, lastName, age){
//       this.firstName = firstName,
//       this.lastName = lastName,
//       this.age = age
//     }
//     set fullName(value){
//     const split = value.split(" ");
//     this.firstName = split[0]
//     this.lastName = split[1]
//     }
//     getBirthYear(){
//         return new Date().getFullYear() - this.age;
//     }
//    get fullName(){
//         return this.firstName + " " + this.lastName
//     }
// }

// let name = "harish";
// let surname = "parihar"
// let fullname = `${name} + ${surname}`

// const name = {
//   name : "harish",
//   agr : 20;
// }

// console.log(fullname)

// class users extends User{
//     constructor(firstName, lastName, age, standard){
//         super(firstName, lastName, age, standard )
//         this.standard = standard
//     }
// }

// class Employee extends User {}

// const user1 = new users("harish", "pariahr", 21);
// const employee = new Employee("shivani", "parihar", 21, "biology");


// class User {
//   static count = 0;
//   #password;

//   constructor(name, password) {
//     this.name = name;
//     this.#password = password;
//     User.count++;
//   }

//   checkPassword(pass) {
//     return this.#password === pass;
//   }

//   static totalUsers() {
//     return User.count;
//   }
// }

// const u1 = new User("Aman", "123");
// const u2 = new User("Rahul", "999");

// console.log(u1.checkPassword("123"));
// console.log(User.totalUsers());
// console.log(u1.password);   

// class Test {
//   static hello() {
//     console.log("Hello");
//   }

//   bye() {
//     console.log("Bye");
//   }
// }

// const t = new Test();

// t.bye();
// t.hello();
// Test.hello();

// const user = {
//   name: "Rohit",

//   greet() {
//     console.log(this.name);
//   },

//   arrow: () => {
//     console.log(this.name);
//   }
// };

// user.greet();
// user.arrow();


// const user = {
//   name : "harish",
//   shivu : "shivani",
//   fullName(){
//   function getAge(){
//   console.log("ander wala this", this)} 
// getAge()
// }
// }


  // const user = {
  //   name : "harish",
  //   shivu : "shivani",
  //   color : ["red", "greeen", "yellow"],
  //   printColor(){
  //     this.color.forEach(function(c){
  //     console.log(c)
  //     })
  // }
  // }
 

  // class user {
  //   constructor (){
  //   this.firstNAme = "harish"
  //   console.log(this)
  //   }
  //   getUser(){
  //   console.log(this)
  //   }
  // }


  // new user





  // let name = "harish";
  // let age = 23;
  // console.log(age);

  // let was a block score can be redecalare but not reasign,
  //  var was a funcation score can be redecaler and resign, 
  //  const was a block score can not bhi redclare and resign


  // let string = "25"
  // let convert = parseInt(string)
  // console.log(typeof convert)

  // let a = 10;
  // let b = 10;
  // let sum = a + b

  // let marks = 272;
  // let pra = marks / 5
  // console.log(pra) 

// let num = [35,6,9,7];
// let maxi = Math.Max(...num);
// console.log(maxi)


// for(let i = 10; i > 0; i--){
//   console.log(i)
// }
// let num = 5
// let fact = 1
// for(let i = num; i > 0; i--){
//   console.log(fact = fact * i)
// }


// let fibonacci = 1;
// for(let i = 0; i < 10; i++){
//   let fibp = i + fibonacci
//   console.log(`${i} + ${fibonacci} = ${fibp}`)
//   let fibp2 = fibonacci + fibp
//   console.log(`${fibonacci} + ${fibp} = ${fibp2}`)
//   fibonacci++
// }



// const { Children } = require("react");




// let numberInput = document.querySelector('.numberInput');
// let submitBtn = document.querySelector('.submitBtn');
// let content = document.querySelector('.content');

// let text = [
//     `I'm baby try-hard hairpin gochujang caviar bump nervous system mercury retrograde scenester A24 pickled 
//     chili crisp gastropub waistcoat ad. Pickled listening bar locavore yes plz. Paleo knausgaard la jetée wide-leg, 
//     waistcoat vagus nerve angela davis wolf cut. Gibraltar ea super 8 hot honey trust fund moon phase gravel bike in this economy.`,

//     `Chemex doomscroll magna +1 franzen plaid slow-carb molly baz sungold A24 mercury retrograde. Dream pop single-origin coffee gibraltar 
//     stereolab adaptogen, harissa tofu koji bolaño crochet. Ube seitan gorpcore helvetica, duis hell of hashtag are.na. Truffaut ullamco hell 
//     of chemex. Praxis hyperpop et green juice.`,

//     `Recession indicator beard orange wine, EMDR trust fund do crudo dirtbag humblebrag next level metrograph sungold girl dinner. Godard black
//      garlic air plant elit girl dinner. Vinyl 3 wolf moon leggings drinking vinegar meditation cliche. Master cleanse buy nothing indie sleaze,
//     ego death yes plz phoebe bridgers super 8 birth chart wayfarers lambrusco lumbersexual sunt viral sound bath.`,

//     `Buy nothing issey miyake poutine williamsburg minim soft launch. Baffler banjo fitzcarraldo, craft beer four loko moka pot neutral milk hotel.
//     Anim noguchi laborum gluten-free eiusmod stussy. Crochet roaster kale chips, enim cassette chili crisp sound bath vibecession.`,

//     `Pop-up activated charcoal Brooklyn breathwork la jetée monstera gawker, mitski DSA qui birth chart mercury retrograde. 
//     Dolore tacos sartorial keytar. Master cleanse ad bitters pour-over. Shakshuka orange wine van life lynch sint. Yuccie umami 
//     messenger bag microdosing bushwick mate health goth ego death tilde akerman vibe check banjo.`,

//     `Noguchi banh mi moon phase duck fat. Candle making pickleback lo-fi, bicycle rights grailed red light therapy black trumpet 
//     neutra nose to tail photo booth. Activated charcoal squid sus la jetée, bespoke recession indicator truffaut criterion. Booktok 
//     supreme tattooed feeld sustainable. Copper mug subway tile cassette hipster runoff voluptate waistcoat try-hard knoll food truck vape manifesting.
//     `,

//     `Signet microdosing mushrooms gawker, hot chicken vice qui nostrud ashwagandha cornhole migas soft launch. Drinking vinegar ennui iPhone 
//     tufting nisi stereolab hammock. Robert walser lockwood fashion axe cupidatat, v60 slugging nervous system try-hard crudo hoodie master cleanse
//      wolf. Shoegaze locavore beard blue bottle tacos no wave four loko banh mi vaporware.
//      `,

//      `Single-origin coffee chillwave hoodie, deadlift deep v slow-carb omakase typewriter hashtag etsy distillery dirtbag 8-bit. 
//      Gluten-free baffler jade roller flannel, culpa consequat v60 YIMBY grain bowl church-key oyster hour. Forage labore dolore kettlebell 
//      paleo. Cupidatat dembow zines, canon event chemex banjo tinned fish photo booth salvia quinoa hell of retro wabi-sabi claire denis. 
//      Authentic rams put a bird on it craft beer same.`,

//      `Deep v natural wine babitz parasocial snackwave pabst enamel pin feral furikake plaid cupidatat you probably haven't heard of them 
//      adaptogen dolor. Tinned fish thundercats dad shoes knoll. Butter board eu bedroom pop bouldering stumptown velit. Cacio e pepe vinyl ut sed. 
//      Girl dinner gentrify tempor neutral milk hotel indie sleaze orange wine crucifix etsy lockwood. Vagus nerve kinfolk venmo health goth caviar
//       bump mate.`
// ]


// function showData(num){
//    for(let i = 0; i < num; i++){
//     console.log(text[i])
//     }
// }

// let number = 0;

// numberInput.addEventListener('input', (e) => {
//     number = Number(e.target.value);
// });

// function showData(number) {
//     let i = 0;

//     content.innerText = '';

//     while (i < number && i < text.length) {
//         content.innerText += text[i] + '\n';
//         i++;
//     }
// }

// submitBtn.addEventListener('click', () => showData(number));



// let inputItems = document.querySelector('.input-items');
// let sbtBtn = document.querySelector('.sbt-btn');
// let textAdd = document.querySelector('.li-items');
// let item = document.querySelector('.item');
// let clear = document.querySelector('.clear');
// let clearBtn = document.querySelector('.clear-btn');


// let input = '';
// inputItems.addEventListener('input' , (e) => {
//   input = e.target.value
// })

// function addItems(input){
//     inputItems.value = " "
//     let item = document.createElement('div');
//     item.classList.add('item');

//     let createSpan = document.createElement('span');
//     let deleteButton = document.createElement('button');

//     deleteButton.classList.add('delete-btn');

//     deleteButton.innerText = 'Delete';
//     createSpan.innerText = input;


//     item.appendChild(createSpan);
//     item.appendChild(deleteButton);

//     textAdd.appendChild(item);

//     deleteButton.addEventListener('click',() => {
//         item.remove();

//     })
// }

// sbtBtn.addEventListener('click', () => {
    
//     if(inputItems.value.trim() !== ""){
//         addItems(input);
//         clear.style.display = "none";
//     }else{
//         clear.style.display = "block";
//     }

// })

// clearBtn.addEventListener('click', () => {
//         textAdd.innerHTML = "";
//  })

// let arr = ["apple","banana","grapes"];
// console.log(arr[0]);
// console.log(arr[2]);
// let res = arr.splice(1,1,"loda")
// console.log(arr)
// console.log(arr.length)
// console.log(arr.includes("apple"))


// let arr = [];
// arr.push(1,2,3)
// const resmoveValue = arr.pop()
// console.log(arr);

// let arr = ["harish","shivani","shihar"];
// arr.unshift("bharti")
// arr.shift()
// console.log(arr)


// let arr = ["harish", "shivani","sumit"];

// for(let i = 0; i < arr.length; i++){
//     console.log(arr[i], i)
// }
// let arr = ["harish", "shivani","sumit"];
// for(a of arr){
//     console.log(a)
// }

// let arr = ["harish", "shivani","sumit"];
// console.log(arr);


// let arr = [2,3,4,5];
// let res = arr.reduce((a,i) => {
// return a + a
// })

// let arr = [2,9,7,5,6,7,5,13];
// let res = arr.reduce((res,ii) => {
// return res > ii ? res : ii
// })

// let arr = [2,9,7,5,6,7,5,13];
// let res = arr.reduce((res,ii) => {
// return res < ii ? res : ii
// })

// let numer = [2,3,4,5,6];
// let res = numer.map((n) => {
//     return n * n
// })

// let numer = ["harish","shivani","sumit"];
// let res = numer.map((n) => {
// return n.toUpperCase()
// })


// let numer = ["harish","shivani","sumit"];
// let res = numer.map((n) => {
// return `${"Mr" + " " + n}`
// })

// let obj = [
//  {name:"Rahul", age:20},
//  {name:"Aman", age:22}
// ]

// let res = obj.map((n) => {
//     console.log(n.name)
// })

// let numner = [2,,3,4,5,6,7,8]

// let res = numner.map((n) => {
//     if(n % 2 === 0){
//         console.log(n)
//     }
// })

// let name = ["harish"]

// let res = name.reduce((ac,ico) => {
// return ac + ico.length;
// },0)

// let numner = [1,2,3,4];
// let res = numner.reduce((acm,curr) => {
//   if(curr % 2 !== 0){
//     return acm + curr
//     } 
//     return acm
// }, 0)

// let number = [2,3,5,6];
// let res = number.filter((n) => {
// return n % 2 !== 0 
// }).reduce((acm,curr) =>{
// return acm + curr
// })


// let img = [
//   {
//     id: 1,
//     img: "https://dummyimage.com/300x200/000"
//   },
//   {
//     id: 2,
//     img: "https://dummyimage.com/300x200"
//   },
//   {
//     id: 3,
//     img: "https://dummyimage.com/300x"
//   }
// ];

// let prev = document.querySelector('.prev');
// let next = document.querySelector('.next');
// let sliderImg = document.querySelector('.slider-img');
// let index = 0;


// function showImg(){
//     sliderImg.src = img[index].img
// }
// showImg()




// next.addEventListener('click', () => {
//   index++;
//   if (index >= img.length) {
//     index = 0;
//   }

//   showImg();
// });

// prev.addEventListener('click', () => {
//   index--;

//   if (index < 0) {
//     index = img.length - 1;
//   }

//   showImg();
// });


// let name = "harish";
// let res = name.split("").reverse("").join("");
// console.log(res)

// let palo = "Level"
// let res = palo.split("").reverse("").join("");

// if(palo.toUpperCase() === res.toUpperCase()){
//   console.log("ye hai bhai")
// }else{
//   console.log("ni hai bhai ")
// }

// let num = [100,12,15,200];
// let res = num.reduce((acc, cuur) => {
// return acc > cuur ? acc : cuur
// })

// const arr = [1, 2, 2, 3, 4, 4];

// const fill = arr.filter((item, index) => {
//   return arr.indexOf(item) === index
// })
// console.log(fill)

// let name = "harish"
// let obj = {}

// for(let n of name){
//     if(obj[n]){
//         obj[n]++
//     }else{
//         obj[n] = 1
//     }
// }
// console.log(obj)


// function flaten(arr){
//     return arr.flat(Infinity)
// }

// console.log(flaten([1,2,[3,[5]]]))




// function sum(a, b){
//     return a + b
// }
// sum(5,6);

// function reverse(name){
//     return name.split("").reverse("").join("")
// }
// reverse("harish");

// function checkNUmber(num){
//     if(num % 2 === 0){
//         console.log("even")
//     }else{
//         console.log("odd")
//     }
// }

// checkNUmber(5)

// function largNum(arr){
// let res = arr.reduce((acm, curr) =>{
//    return acm > curr ? acm : curr
//     }) 
// return res;
// }

// console.log(largNum([1, 5, 2, 9, 3]));

// function countVow(stg){
//     let count = 0;
//     let vowels = "aeiou";

//     for(let s of stg){
//       if(vowels.includes(s)){
//         count++
//       }
//     }
//     return count
// }
// console.log(countVow("harish"))

// let arr = [1,1,1,1,12,2,2,2,2,2,12];
// let res = [...new Set(arr)]

// console.log(res)


// let name = "madam"

// function checkPalo(name){
//   let reverse = name.split("").reverse("").join("")
//   if(name === reverse){
//     console.log("ye hai bhai")
//   }else{
//     console.log("ye ni hai")
//   }
// }
// checkPalo(name)

// let sort = [1,20,6,7,8];

// function letsSort(arr){
//     for(let i = 0; i < arr.length; i++){
//         for(let j = i + 1; j < arr.length; j++){
//             if(arr[i] > arr[j]){
//                [arr[i], arr[j]] =   [arr[j], arr[i]]
//             }
//         }
//     }
//     return arr
// }

// console.log(letsSort(sort))

// function factt(num){
// let fact = 1
//  for(let i = num; i > 0; i--){
//     console.log(fact = fact * i)
//  }
// }

// factt(5)

// function falter(flat){
//     let res = [...new Set(flat)]
//     return res
// }


// let name = "harsih";
// let age = 20;
// let student = true;

// console.log("name",name)
// console.log("age",age)
// console.log("student",student)



// for(let i = 1; i <= 10; i++){
//     console.log(i)
// }

// let arr = ["apple", "banana", "mango", "grapes", "orange"];
// console.log(arr[0]);
// console.log(arr[4]);

// let obj = {
//     brand : "tata",
//     modal : 2025,
//     year : 2025
// }

// console.log(obj.modal)
// console.log(obj.year)


// let arr = [2, 4, 6, 8, 10];

// for(let i = 0; i < arr.length; i++){
//     console.log(arr[i] * 2)
// }


// let arr = [10, 20, 30, 40];
// let sum = 0;

// for(let i = 0; i < arr.length; i++){
//     sum = sum + arr[i]
// }

// console.log(sum)

// let arr = [1,2,3,4,5,6,7,8];

// for(let i = 0; i < arr.length; i++){
//     if(arr[i] % 2 === 0){
//         console.log(arr[i])
//     }
// }

// let obj = [
//  {name: "Rahul", age: 20},
//  {name: "Aman", age: 22},
//  {name: "Riya", age: 19}
// ]

// for(let key in obj){
//     console.log(obj[key].name)
// }


// let arr = [3, 7, 2, 15, 9];

// let res = arr.reduce((acm, curr) => {
//   return acm > curr ? acm : curr 
// })


// let arr = [3, 7, 2, 15, 9];
// let max = arr[0];

// for(let i = 0; i < arr.length; i++){
// if(arr[i] > max){
//     max = arr[i]
// }
// }
// console.log(max)

// let arr = [1,2,3,4,5];
// let res = arr.reverse()
// console.log(res)

// for(let i = arr.length - 1; i >= 0; i--){
//    console.log(arr[i])
// }

// let num = [1,2,3,4,5,6,7,8,10];
// let count = 0;


// for(let i = 0; i < num.length; i++){
//   if(num[i] % 2 === 0){
//     count++
//   }
// }
// console.log(count);



// let arr = [1,2,3,2,4,5,1,5];

// let res = [...new Set(arr)];

// let res = arr.filter((item, index) => {
//     return arr.indexOf(item) !== index;
// })
// console.log(res)


// let arr = [1,2,3,4,5,6,7];
// let sum = 0

// for(let i = 0; i < arr.length; i++){
// if(arr[i] % 2 !== 0){
//     sum = arr[i] + sum
// }
// }

// console.log(sum)



// let name = "madam";
// let rev = name.split("").reverse("").join("");

// if(name === rev){
//     console.log(true)
// }else{
//     console.log(false)
// }

// let arr = ["a","b","a","c","b","a"];
// let freq = {}

// for(let i = 0; i < arr.length; i++){
//     let char = arr[i];
//     if(freq[char]){
//         freq[char]++
//     }else{
//         freq[char] = 1
//     }
// }
// console.log(freq)

// let stg = "hello world javascript";
// let res =  stg.split(" ").map((a) =>  a[0].toUpperCase() + a.slice(1)).join(" ");


// function hello(){
//     console.log("Hello JavaScript")
// }

// hello()


// function sum(a,b){
//    return a + b
// }

// sum(1,1)

// function checkEvenOdd(num){
//     if(num % 2 === 0){
//         return "Even"
//     }else{
//         return "Odd"
//     }
// }
// checkEvenOdd(2)


// function square(num){
//   return num * num
// }
// square(5)

// function countLenth(stg){
// return stg.length
// }
// countLenth("harish")



// function findMax(num){
//   let res = num.reduce((acm, curr) => {
//     return acm > curr ? acm : curr
//   })
//   return res
// }

// findMax([2,8,4,1])


// function reverse(stg){
// return stg.split("").reverse("").join("")
// }
// reverse("harish")



// let count = 0
// let vowels = "aeiou";
// function countVowels(name){
// for(n of name){
//    if(vowels.includes(n)){
//     count++
//    }
// }
// return count
// }
// countVowels("harish");  


// function captialLetter(stg){
// return stg.split(" ").map((a) => a[0].toUpperCase() + a.slice(1)).join(" ");
// }


// function pilo(stg){
// let rev = stg.split("").reverse("").join("")
// if(rev === stg){
//     return true
// }else{
//     return false
// }
// }

// pilo("madam");

// function check(arr){
//     let obj = { even : [] , odd : []}
//     arr.forEach((a) => {
//      if(a % 2 === 0){
//         obj.even.push(a)
//      }else{
//         obj.odd.push(a)
//      }
//     })
//     return obj
// }

// check([8,7,6,5,4,8,9])


// function evenCount(arr){
// return arr.filter((a) => a % 2 === 0).map((acm) => acm * acm)
// }


// let user = [
//  {name:"Rahul", age:20},
//  {name:"Aman", age:22},
//  {name:"Riya", age:19}
// ]

// function findUser(person){
// let search = person.find((u) => {
//     if (u.age >= 22){
//         return user
//     }
// })
// return search
// }

// findUser(user)

// function checkNum(num){
// let value =  num.find((n) => n < 0)
// return value
// }

// checkNum([2,4,-1,8])

// const arr = [1, 2, 3, 4, 5];

// function rev(arr){
//     return arr.splice(" ").reverse(" ").join(" ")
// }


// let arr = [10, 5, 80, 25, 40,];
// let max = 0
// for(let i = 0; i < arr.length; i++){
//    if(arr[i] > max){
//     max = arr[i]
//    }
// }
// console.log(max)

// let arr = [10, 5, 80, 25, 40];
// let max = Math.max(arr);
// console.log(max)

// let arr = [1, 2, 3, 2, 1, 5];
// let res = [...new Set(arr)]
// console.log(res);

// let max = arr.filter((item , index) => arr.indexOf(item) === index)
// console.log(max)

// let arr = [10, 20, 30, 40, 50];
// let max = 0;
// let secondMax = 0;

// for(let i = 0; i < arr.length; i++){
//   if(arr[i] > max){
//     secondMax = max
//    max = arr[i]
//   }else if(arr[i] > secondMax){
//     secondMax = arr[i]
//   }
// }
// console.log(max)
// console.log(secondMax)

// let arr1 = [1,2,3]
// let arr2 = [4,5,6];
// let me = arr1.concat(arr2)
// let se = [...arr1, ...arr2]
// let lo = []
// for(let i = 0; i < arr1.length; i++){
//     lo.push(arr1[i])
// }
// for(let i = 0; i < arr2.length; i++){
//     lo.push(arr2[i])
// }
// console.log(me)
// console.log(se)
// console.log(lo)


// function filterEven(arr){
//     return arr.filter((a) => a % 2 === 0)
// }
// filterEven([1,2,3,4,5])


// function findSUm(arr){
//   return arr.reduce((acm, curr) => acm + curr)
// }
// findSUm([10,20,30])

// let obj = [
//  {name:"A", age:20},
//  {name:"B", age:20},
//  {name:"C", age:25}
// ]
// function getAge(arr) {
//   for(let key in arr){
//     console.log(arr[key].age)
//   }
// }

// getAge(obj)


// function calculate(a, b, callback){
// return callback(a, b)
// }
// function add(a, b){
//     return a + b
// }

// calculate(5,10,add)

// function counter(value){
// let count = 0
//  return function(){
//     count++
//  return count
// }
// }

// const c = counter();


// function chekPalindrome(stg){
// let rev = stg.split(" ").reverse().join(" ");
// if(rev === stg){
//     console.log(true)
// }
// else{
//     console.log(false)
// }
// }

// chekPalindrome("madam")

// let num = 5;
// let fact = 1
// for(let i = 5; i > 0 ; i--){
//    fact = fact * i
// }
// console.log(fact)

// const user = {
//  name:"Rahul",
//  age:25,
//  city:"Delhi"
// };


// for(key in user){
// console.log(key, user[key])
// }


// fetch('https://jsonplaceholder.typicode.com/users')
// .then((res) => res.json())
// .then((data) => {
//     for(let i = 0; i < data.length; i++){
//     console.log(data[i].name)
//     }
// })

// let name = "harish";
// let obj = {}

// for(let char of name){
//     obj[char] = (obj[char] || 0) + 1
// }
// console.log(obj)


// function getConsonantCount(sentence){
//   const vowels = "aeiou";
//   let count = 0;

//   for (const char of sentence.toLowerCase()) {
//     if (!vowels.includes(char)) {
//       count++;
//     }
//   }
//   return count;
// }




// const arr = [1, 2, 3, 4];

// const result = arr
//   .filter(x => x % 2 === 0)
//   .map(x => x * 2)
//   .reduce((a, b) => a + b, 0);

// console.log(result); 
// ans 12

// const arr = [1, 2, 3];

// arr.forEach((item) => {
//   if (item === 2) return
//   console.log(item)
// });

// 3. map() aur forEach() me practical difference kya hai?
// map - return karta hai kuch na kuch 
// forEach - return nhi karta hai kuch 

// function outer() {
//   let count = 0;

//   return function inner() {
//     count++;
//     return count;
//   };
// }

// const fn1 = outer();
// const fn2 = outer();

// console.log(fn1());// 1
// console.log(fn1());// 2
// console.log(fn2());// 1

// const obj = {
//   name: "JS",
//   normal() {
//     console.log(this.name);
//   },
//   arrow: () => {
//     console.log(this.name);
//   }
// };

// obj.normal();// js ye hmesa obj ko point krra hai jo sbse najrk wala ha 
// obj.arrow();// undefined  isme isko pa nhi lg ra ki kisko point krna hai


// const a = "hello";
// const b = new String("hello");

// console.log(a == b); //true
// console.log(a === b); // false


// let str = "hello";

// str[0] = "H";

// console.log(str); ye update nhi hoga because str is a primiti data typa and sting was immputable we can not change it 

// const arr = ["a", "b", "c"];

// const result = arr.map((item, index, array) => {
//   array.push("x");
//   return item.toUpperCase();
// });

// console.log(result); //[A, B, C]
// console.log(arr); //[a, b, c, x, x, x]

// const arr = [1, 2, 3, 4];

// const result = arr.reduce((acc, curr) => {
//   acc[curr] = curr * 2;
//   return acc;
// }, {});

// console.log(result);

// let arr1 = [1,2,3];
// let arr2 = arr1;

// arr2.push(4);

// console.log(arr1) //[1, 2, 3] 
// console.log(arr2) // [1, 2, 3, 4]


// function add(a, b){
//   return a + b
// }

// add(5, 3);

// function checkNum(num){
//  if(num % 2 === 0){
//   return "num is evem"
//  }else{
//   return "num is odd"
//  }
// }
// checkNum(5)


// function convertUpp(stg){
//   return stg.toUpperCase()
// }
// convertUpp("harish")


// function bignum(num){
//   return num.reduce((acm, curr) => acm > curr ? acm : curr)
// }
// bignum([4, 8, 2, 20, 7])


// let car = {
//   brand: "BMW",
//   model: "X5",
//   year: 2024
// };

// for(let key in car){
//   console.log(key, car[key])
// }

// let person = {
//   name: "Rohit",
//   greet : function(){
//   return console.log("Hello", this.name)
//   }
// };


// let user = {
//   name: "Amit",
//   address: {
//     city: "Jaipur",
//     state: "Rajasthan"
//   }
// };

// console.log(user.address.state)


// let arr = [1,2,3,4,5];
// let res = arr.map((a)=> a * a)
// console.log(res)

// let arr = [10,15,20,25,30];
// let res = arr.filter((a) => a % 2 === 0);
// console.log(res)

// let sum = [1,2,3,4,5];
// let res = sum.reduce((acm, curr) => acm + curr)
// console.log(res)

// let arr = [5,10,15,20];
// let res = arr.find((a) => a === 15);
// console.log(res)

// let arr = [10,20,30,120];
// let res = arr.some((a) => a > 100);
// console.log(res)


// let arr = [1,2,3,4];
// let res = arr.every((a) => a >= 0);
// console.log(res) 

// let arr = [50,10,100,5];
// let res = arr.sort((a, b)=> a - b)
// console.log(res) 

// const users = [
//   { name: "Aman", age: 20 },
//   { name: "Rahul", age: 25 },
//   { name: "Priya", age: 18 },
//   { name: "Neha", age: 30 }
// ];

// let newArr = [];
// let total = 0

// for(let key in users){
// total = users.reduce((sum, user) => sum + user.age, 0); 
//   if(users[key].age > 21){
//     newArr.push(users[key])
//   }
// }

// console.log(newArr)
// console.log(total)

// let arr = [1,2,2,2,2,3,]
// // let res = [...new Set(arr)]
// // console.log(res)

// let res = arr.filter((item, index) => arr.indexOf(item) === index)
// console.log(res);

// let obj1 = {a : 1};
// let obj2 = {b : 2};

// // let merge = {...obj1, ...obj2}
// let merge = Object.assign({}, obj1 , obj2)
// console.log(merge)

// const obj = { name: "John" };

// console.log("name" in obj);
// console.log(obj.hasOwnProperty("name"));


// console.log("start");
// for(let i = 0; i <= 10; i++){
//         console.log(i)
// }
// console.log("end");


// const arr = [1, 2, 3]
// arr[4] = 5
// console.log(arr)
// console.log(arr.length)

// const [ , , , a] = [10, 20, 30, 40, 50];
// console.log(a)

// const [...a] = [10, 20, 30, 40, 50];
// console.log(a[3])

// const { 3 : a} = [10, 20, 30, 40, 50];
// console.log(a)

// function abc(name){
//     this.name = name
//     console.log("hii", name)
// }

// const v = new abc("harish");
// console.log(v)

// const clock = document.querySelector('.clock');
// const timeContent = document.querySelector('.time-content');

// function start(n){
//     return n.toString().padStart(2, '0');
// }

// function renderUi() {
//   const now =  new Date();
//   const hour = start(now.getHours());
//   const min = start(now.getMinutes());
//   const sec = start(now.getSeconds());

//   timeContent.innerText = `${hour}:${min}:${sec}`;
// }

// renderUi();
// setInterval(renderUi, 1000);


// const arr = [1, 2, 3, 2, 4, 5, 1, 6, 3];

// const res = arr.filter((item, index) => {
//     return arr.indexOf(item) !== index
// })
// console.log(res);


// const arr = [1, [2, [3, 4], 5], 6];
// console.log(arr.flat(Infinity));




// function debounce(fn, delay) {
// const search = debounce(() => {
//   console.log("API Called");
// }, 500);}

// debounce("heelo")

// function createUser(name){
//     let userName = name
//    return {
//     getName : function(){
//     console.log(name)
//    },
//      setName(newName) {
//       userName = newName;
//     }
//    }
// }


// const user = createUser("hairsh");
// user.setName("rohit");
// user.getName()

// user.setName("Rohit");

// console.log(user.getName()); // Rohit


// Reverse a string
// function reverseString(str) {
//   return str.split("").reverse("").join("")
// }
// reverseString("harish")

// // Find the largest number in an array
// function findLargest(arr) {
//   let res = arr.reduce((acm,  curr) => {
//     return arr > curr ? acm : curr
//   })
//   return res
// }

// console.log(1 + "2" + 3);//123
// console.log(1 + 2 + "3");//33


// let leftBtn = document.querySelector('.left-btn');
// let rightBtn = document.querySelector('.right-btn');
// let leftText = document.querySelector('.left-text');
// let rightText = document.querySelector('.right-text');

// let leftCount = 10;
// let rightCount = 0;

// leftText.innerText = `${leftCount} Apple`;
// rightText.innerText = `${rightCount} Apple`;

// rightBtn.addEventListener('click', () => {
//   if (leftCount > 0) {
//     leftCount--;
//     rightCount++;

//     leftText.innerText = `${leftCount} Apple`;
//     rightText.innerText = `${rightCount} Apple`;
//   }
// });

// leftBtn.addEventListener('click', () => {
//   if (rightCount > 0) {
//     rightCount--;
//     leftCount++;

//     leftText.innerText = `${leftCount} Apple`;
//     rightText.innerText = `${rightCount} Apple`;
//   }
// });


// Online Javascript Editor for free
// Write, Edit and Run your Javascript code using JS Online Compiler

// Online Javascript Editor for free
// Write, Edit and Run your Javascript code using JS Online Compiler
// for(i = 0; i < 10; i++) {
//     setTimeout(function() {
//       console.log(i);  
//     }, 0);
// }
// console.log("Start small. Ship something.");
// 10

// console.log(1 < 2 < 3); // true
// console.log(3 > 2 > 1); // true
// console.log([] == ![]);  // false

// let a = [1,2,3];
// a[100] = 99;
// console.log(a.length);
// console.log(a)

// 11
// const counts = ['one', 'two', 'three'];
// counts.length = 0;
// console.log(counts);
// refernce error 
// // // two 
// let arr = ['a','b','c','a','b', 'd'] 
// // // let obj={'a':3,b:'1','c':2}

// const obj = arr.reduce((acr, curr) => {
//     console.log("pehle", acr)
//   acr[curr] = (acr[curr] || 0) + 1;
//   console.log("baad mei", acr)
//   return acr;
// }, {})

// let obj1 = {a : 3, b : 4, c : 5}
// console.log(obj1[c])

// console.log(obj)


// let arr = ['a','b','c'] 
// const users = [
//   { name: 'Ram', company: 'TCS' },
//   { name: 'Shyam', company: 'Infosys' },
//   { name: 'Mohan', company: 'TCS' },
//   { name: 'Sita', company: 'Wipro' }
// ];

// let res = users.reduce((acm, curr) => {
// acm[curr.company] = (acm[curr.company] || 0) + 1;
// return acm;
// }, {})
// console.log(res)

// {
//   TCS: 2,
//   Infosys: 1,
//   Wipro: 1
// }


// {
//   TCS: [
//     { name: 'Ram', company: 'TCS' },
//     { name: 'Mohan', company: 'TCS' }
//   ],
//   Infosys: [
//     { name: 'Shyam', company: 'Infosys' }
//   ],
//   Wipro: [
//     { name: 'Sita', company: 'Wipro' }
//   ]
// }


// const h2 = React.createElement( 'h2', { className: "heading" }, "React web page");
// const root = ReactDOM.createRoot( document.getElementById("root"));
// root.render(h2);



// let a = 10;
// let b = a;
// b = 20;

// console.log(a);
// console.log(b);
// console.log("first")



// let nameInput = document.querySelector(".name");
// let namee = document.querySelector(".namee");
// let age = document.querySelector(".agee");
// let ageInput = document.querySelector(".age");
// let btnClick = document.querySelector('.btn-click');
// let showHide = document.querySelector('.showHide');



// btnClick.addEventListener('click', (e) => {
//    e.preventDefault()
//     console.log(nameInput.value)
//     console.log(ageInput.value)
//     namee.innerText = nameInput.value
//     age.innerText = ageInput.value
// })

// showHide.addEventListener('click', () => {
//    namee.removeAttribute('name')
// })



// function getAname(name){
// let updatedName = name.replace(/\s+/, "_");
// return updatedName.toLowerCase()
// }
// function countVowels(stg){
//     let vovw = "aeiou";
//     let count = 0
//     for(s of stg){
//       if(vovw.includes(s)){
//       count++
//     }}
// return count
// }

// let num = [10, 5, 20, 8, 15];
// // let res = num.reduce((acm, curr) => {
// // let first =  acm > curr ? acm : curr
// // return first
// // })
// let max = 0
// let second = 0

// for(let i = 0; i < num.length; i++){
//     if(num[i] > max){
//         second = max
//         max = num[i]
//     }else if(num[i] > second){
//         second = num[i]
//     }
// }


// console.log(max)
// console.log(second)


// let obj = [
//   { name: "Phone", price: 10000, qty: 2 },
//   { name: "Cover", price: 500, qty: 3 }
// ];

// let res = obj.reduce((acm, curr) => {
// let mul2 = curr.price * curr.qty
// return acm + mul2
// }, 0)

// let arr = [1,2,3,2,4,5,1];
// let res = arr.filter((item, index) => arr.indexOf(item) !== index);
// console.log(res)


// let obj =[
//   { name: "A", grade: "A" },
//   { name: "B", grade: "B" },
//   { name: "C", grade: "A" }
// ];


// let res = obj.filter(a  => a.grade === "A")
// let yeadd = obj.push[res]
// console.log(yeadd)

// let arr = [1, [2, 3], [4, [5, 6]]];
// let newww = arr.flat(Infinity)
// console.log(newww)

// let obj = [
//   { title: "Task1", completed: true },
//   { title: "Task2", completed: false },
//   { title: "Task3", completed: true }
// ];
// let countTrue = 0
// let countFalse = 0
// let newObj = {}
// // for(let key in obj){
// // if(obj[key].completed == true){
// //    countTrue++
// // }else if(obj[key].completed == false){
// // countFalse++
// // }
// // }
// // console.log(countTrue)
// // console.log(countFalse)

// let res = obj.reduce((acm, curr) => {
// let count = curr.completed == true ? countTrue++ : countFalse++
// newObj.completed = countTrue;
// newObj.pending = countFalse;
// return newObj
// }, 0)


// let arr = [1,1,2,2,3,3,4]
// let res = arr.filter((item, index) => arr.indexOf(item) !== index);
// console.log(res)





// let name = prompt("Enter A Name");
// let rev = name.split("").reverse("").join("");
// console.log(rev);

// let name = prompt("Enter A Name")
// let rev = name.split("").reverse("").join("")
// console.log(rev)
// if(name === rev){
//     console.log("Palindrome")
// }else{
//     console.log("Not a Palindrome")
// }

// let number = [4, 10, 2, 99, 7];
// let res = number.reduce((acm, curr) => {
// return acm > curr ? acm : curr
// })

// let number = [4, 10, 2, 99, 7];
// let max = 0;
// let second = 0
// for(let n of number){
//     if(n > max){
//         second = max
//         max = n
//     }else if(n > second){
//       second = n
//     }
// }
// console.log(max)
// console.log(second)

// let name = "JAVASCRIPT";
// let vovw = "aeiou";
// let count = 0

// for(let n of name.toLowerCase()){
// if(vovw.includes(n)){
// count++
// }
// }
// console.log(count)

