const saveButton = document.getElementById("save");

saveButton.addEventListener("click", (e) => {
  const emailInput = document.getElementById("exampleFormControlInput1");
  const textInput = document.getElementById("exampleFormControlTextarea1");
  console.log({ emailInput, textInput });

  const email = emailInput.value;
  const text = textInput.value;

  console.log({ email, text });

  window.location.href = `./about-us.html?email=${email}&message=${text}`;
});
