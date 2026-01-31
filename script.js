// JavaScript DOM Assignment-2
// Name: Rizwan Ulah
// Roll No : 493961
// ,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,

// Task-1  Select Element by ID 
let heading = document.getElementById("heading");
heading.innerText = "DOM Element Selected by ID";
console.log(heading);

// ............................................................................................................

// Task-2 Select Elements by Tag Name
let paragraphs = document.getElementsByTagName("p")[0];
paragraphs.innerText = "First Paragraph Selected by Tag Name";
console.log(paragraphs);


// ............................................................................................................

// Task-3 Select Elements by Class Name

let button = document.getElementsByClassName("button")[1];
button.innerText = "Click Me";
console.log(button);

// ............................................................................................................ 


// Task-4 Select Elements by query Selector

let h1 = document.querySelector("#h1");
h1.innerText = "DOM Element Selected by Query Selector";
console.log(h1);

// ............................................................................................................ 

// Task-5 Select Elements by query Selector All

let listItem= document.querySelectorAll(".li");
listItem[0].style.color = "green";
listItem[1].style.color = "green";
listItem[2].style.color = "green";
listItem[3].style.color = "green";
console.log(listItem);

// ............................................................................................................

// Task-6 Change Style using selected Element

let para = document.querySelector(".para");
para.style.color = "red";
para.style.fontSize = "25px";
para.style.backgroundColor = "blue";
console.log(para);

// ............................................................................................................
// Assignment - 2 is Completed