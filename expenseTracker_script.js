
// =====================  STRUCTURE  ===========================
// (1) Declare global variables
// (2) function [loadTransactionDetails(p)]{Vsign.?:,Vitem.createElement,addclass?:,innerHTML,appendChild}
// (3) function [removeTrans(p)]{if(pconfirm){.filter,calls}else{}}
// (4) function [config()]{empty,.forEach,call}
// (5) function [updateAmount()]{Vamounts.map,Vtotal.reduce,innerHTML,Vincome.filter.reduce.toFixed,innerHTML,Vexpense.filter.reduce.toFixed,innerHTML}
// (6) addSubmit
// (7) function [addTransaction(p)]{preventDefault,if(p){alert}else{Vtransaction.obj}.push,emptys,calls}
// (8)VlocalStorageTrans.parse
// (9)vtransactions{?:}
// (10) function [updateLocalStorage()]{.setItem(.stringify)}
// (11) function [uniqueId()]{return}

const balance = document.querySelector("#balance");
const inc_amt = document.querySelector("#inc-amt");
const exp_amt = document.querySelector("#exp-amt");
const form = document.querySelector("#form");
const description = document.querySelector("#desc");
const amount = document.querySelector("#amount");
const trans = document.querySelector("#trans");

// const dummyData = [
//   { id: 1, description: "flower", amount: -20 },
//   { id: 2, description: "salary", amount: 3500 },
//   { id: 3, description: "book", amount: -40 },
//   { id: 4, description: "camera", amount: -100 },
//   { id: 5, description: "petrol", amount: 270 },
// ];
// let transactions = dummyData;

const localStorageTrans = JSON.parse(localStorage.getItem("trans"));
let transactions =
  localStorage.getItem("trans") !== null ? localStorageTrans : [];
function loadTransactionDetails(transaction) {
  const sign = transaction.amount < 0 ? "-" : "+";
  const item = document.createElement("li");
  item.classList.add(transaction.amount < 0 ? "exp" : "inc");
  item.innerHTML = `
    ${transaction.description}
    <span>${sign} ${Math.abs(transaction.amount)}</span>
    <button class="btn-del" onclick="removeTrans(${
      transaction.id
    })">x</button>`;
  trans.appendChild(item);
}

function removeTrans(id) {
  if (confirm("Are you sure you want to delete transaction ?")) {
    transactions = transactions.filter((transaction) => transaction.id != id);
    config();
    updateLocalStorage();
  } else {
    return;
  }
}
function updateAmount() {
  const amounts = transactions.map((transaction) => transaction.amount);
  const total = amounts.reduce((acc, item) => (acc += item), 0).toFixed(2);
  balance.innerHTML = `$ ${total}`;
  const income = amounts
    .filter((item) => item > 0)
    .reduce((acc, item) => (acc += item), 0)
    .toFixed(2);
  inc_amt.innerHTML = `$ ${income}`;
  const expense = amounts
    .filter((item) => item < 0)
    .reduce((acc, item) => (acc += item), 0)
    .toFixed(2);
  exp_amt.innerHTML = `$ ${Math.abs(expense)}`;
}
function config() {
  trans.innerHTML = "";//empty list first
  transactions.forEach(loadTransactionDetails);
  updateAmount();
}
function addTransaction(e) {
  e.preventDefault();
  if (description.value.trim() === "" || amount.value.trim() === "") {
    alert("please Enter Description and Amount");
  } else {
    const transaction = {
      id: uniqueId(),
      description: description.value,
      amount: +amount.value,
    };
    transactions.push(transaction);
    description.value = "";
    amount.value = "";
    loadTransactionDetails(transaction);
    updateAmount();
    updateLocalStorage();
  }
}
function uniqueId() {
  return Math.floor(Math.random() * 100000);
}
form.addEventListener("submit", addTransaction);

function updateLocalStorage() {
  localStorage.setItem("trans", JSON.stringify(transactions));
}
