//Obtendo elemento do formulário
const amount = document.getElementById("amount");
const currency = document.getElementById("currency");
const form = document.querySelector("form");
const footer = document.querySelector("main footer");
const description = document.getElementById("description");
const result = document.getElementById("result");

//Cotação das moedas.
const USD = 5.33;
const EUR = 6.18;
const GBP = 7.01;
const CAD = 3.8;
const ARS = 0.0038;

//Manupulando o amount para receber apenas números:
amount.addEventListener("input", () => {
  const hasCharacterRegex = /\D+/g;

  amount.value = amount.value.replace(hasCharacterRegex, "");
});

//Captando o evento de submit do formulário
form.onsubmit = (event) => {
  event.preventDefault();

  console.log(currency.value);
  switch (currency.value) {
    case "USD":
      convertCurrency(amount.value, USD, "$");
      break;

    case "EUR":
      convertCurrency(amount.value, EUR, "€");
      break;

    case "GBP":
      convertCurrency(amount.value, GBP, "£");
      break;

    case "CAD":
      convertCurrency(amount.value, CAD, "C$");
      break;

    case "ARS":
      convertCurrency(amount.value, ARS, "$");
      break;
  }
};

//Função para converter a moeda;
function convertCurrency(amount, price, symbol) {
  try {
    footer.classList.add("show-result");
    description.textContent = `${symbol}1 = ${price}`;

    let total = amount * price;

    result.textContent = "R$ " + total;
  } catch (error) {
    footer.classList.remove("show-result");
    console.log("Error");
  }
}


function formatCuurencyBRL(value) {
  return Number(value).toLocaleString("pt-Br", {
    style: currency,
    currency: "BRL",
  });
}
