const queryString = window.location.search;

const urlParams = new URLSearchParams(queryString);

const email = urlParams.get("email");
const msg = urlParams.get("message");

console.log(email, msg);

const alert1 = document.getElementById("alert1");

alert1.innerText = email;

// this is comment
const alert2 = document.getElementById("alert2");
alert2.innerText = msg;
