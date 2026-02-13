window.onload = function() {

let who = ['The dog', 'My grandma', 'The mailman', 'My bird'];
let action = ['ate', 'peed', 'crushed', 'broke'];
let what = ['my homework', 'my phone', 'the car'];
let when = ['before the class', 'when I was sleeping', 'while I was exercising', 'during my lunch', 'while I was praying'];

i=Math.floor(Math.random() * who.length);
j=Math.floor(Math.random() * action.length);
k=Math.floor(Math.random() * what.length);
l=Math.floor(Math.random() * when.length);

let arrayWords=who[i]+" "+action[j]+" "+what[k]+" "+when[l];

let currentContent = document.getElementById("excuse").innerHTML;
console.log(currentContent);

document.getElementById("excuse").innerHTML = arrayWords;

};