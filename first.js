document.addEventListener("DOMContentLoaded", () => {

const BASE_URL =
"https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/";

const currencyCodes = [
  "USD","INR","EUR","AUD","GBP","JPY","CAD","CHF","CNY","SGD"
];

const countryList = {
  USD: "US",
  INR: "IN",
  EUR: "EU",
  AUD: "AU",
  GBP: "GB",
  JPY: "JP",
  CAD: "CA",
  CHF: "CH",
  CNY: "CN",
  SGD: "SG"
};

const fromSelect = document.querySelector(".from");
const toSelect = document.querySelector(".to");
const fromFlag = document.querySelector(".from-flag");
const toFlag = document.querySelector(".to-flag");
const msg = document.querySelector(".msg");
const swapBtn = document.querySelector(".swap");
const convertBtn = document.querySelector(".convert");
const amountInput = document.querySelector(".amount");


// Load dropdown
function loadOptions(select, defaultValue) {
  select.innerHTML = "";
  currencyCodes.forEach(code => {
    const option = document.createElement("option");
    option.value = code;
    option.textContent = code;
    if (code === defaultValue) option.selected = true;
    select.appendChild(option);
  });
}

// Update flag
function updateFlag(select, img) {
  const countryCode = countryList[select.value];
  img.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
}

// Convert function
async function convertCurrency() {

  let amount = amountInput.value;
  if (!amount || amount <= 0) {
    amount = 1;
    amountInput.value = 1;
  }

  const fromCurr = fromSelect.value.toLowerCase();
  const toCurr = toSelect.value.toLowerCase();

  try {
    msg.innerText = "Converting...";

    const response = await fetch(`${BASE_URL}${fromCurr}.json`);
    const data = await response.json();

    const rate = data[fromCurr][toCurr];
    const finalAmount = (amount * rate).toFixed(2);

    msg.innerText =
      `${amount} ${fromSelect.value} = ${finalAmount} ${toSelect.value}`;

  } catch (error) {
    msg.innerText = "Error fetching exchange rate";
  }
}


// Initial setup
loadOptions(fromSelect, "USD");
loadOptions(toSelect, "INR");
updateFlag(fromSelect, fromFlag);
updateFlag(toSelect, toFlag);


// Events
fromSelect.addEventListener("change", () =>
  updateFlag(fromSelect, fromFlag)
);

toSelect.addEventListener("change", () =>
  updateFlag(toSelect, toFlag)
);

swapBtn.addEventListener("click", () => {

  let temp = fromSelect.value;
  fromSelect.value = toSelect.value;
  toSelect.value = temp;

  updateFlag(fromSelect, fromFlag);
  updateFlag(toSelect, toFlag);

  convertCurrency();
});

convertBtn.addEventListener("click", convertCurrency);

});
