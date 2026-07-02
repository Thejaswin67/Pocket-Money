const form = document.getElementById("transactionForm");
const list = document.getElementById("list");

const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");

let transactions =
JSON.parse(localStorage.getItem("transactions")) || [];

function saveData(){

localStorage.setItem(
"transactions",
JSON.stringify(transactions)
);

}

function updateValues(){

const amounts =
transactions.map(item=>item.amount);

const total =
amounts.reduce((a,b)=>a+b,0);

const inc =
amounts
.filter(item=>item>0)
.reduce((a,b)=>a+b,0);

const exp =
amounts
.filter(item=>item<0)
.reduce((a,b)=>a+b,0);

balance.innerText=`₹${total}`;

income.innerText=`₹${inc}`;

expense.innerText=`₹${Math.abs(exp)}`;

}

function render(){

list.innerHTML="";

transactions.forEach(transaction=>{

const li=document.createElement("li");

li.innerHTML=`

<div>

<strong>${transaction.text}</strong>

<br>

<small>${transaction.date}</small>

</div>

<div>

₹${transaction.amount}

<span
class="delete"
onclick="removeTransaction(${transaction.id})">

🗑

</span>

</div>

`;

list.appendChild(li);

});

updateValues();

saveData();

}

form.addEventListener("submit",(e)=>{

e.preventDefault();

const text=document.getElementById("text").value;

const amount=Number(document.getElementById("amount").value);

const date=document.getElementById("date").value;

transactions.push({

id:Date.now(),

text,

amount,

date

});

form.reset();

render();

});

function removeTransaction(id){

transactions=
transactions.filter(item=>item.id!==id);

render();

}

render();