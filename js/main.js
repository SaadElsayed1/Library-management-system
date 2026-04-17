import {getAllBooks,addBook,deleteBook,updateBook,searchBooks} from "./book.js";
import {borrowBook,returnBook,getBorrowedBooks} from "./borrow.js";

// log in 
const loginBtn = document.getElementById("loginBtn");

loginBtn?.addEventListener("click",function(){

const username = document.getElementById("adminUser").value;
const password = document.getElementById("adminPass").value;

const error = document.getElementById("loginError");

if(username==="admin" && password==="1234"){

document.getElementById("loginBox").style.display="none";
document.getElementById("adminPanel").style.display="block";

}else{

error.textContent="Wrong username or password";

}

});

//! end of log in 

const booksDiv=document.getElementById("books") || document.getElementById("booksContainer");

const isAdmin=!!document.getElementById("addBookForm");

function renderBooks(list=getAllBooks()){

if(!booksDiv) return;

booksDiv.innerHTML="";

list.forEach(b=>{

const div=document.createElement("div");

div.className="book";

div.innerHTML=`

<img src="${b.coverimg||''}" width="120">

<h3>${b.title}</h3>
<p>${b.author}</p>
<p>Quantity: ${b.quantity}</p>

${isAdmin ?

`<button onclick="editBook(${b.id})">Edit</button>
<button onclick="removeBook(${b.id})">Delete</button>`

:

`<button onclick="borrow(${b.id})">Borrow</button>
<button onclick="giveBack(${b.id})">Return</button>`

}

`;

booksDiv.appendChild(div);

});

}

window.borrow=id=>{
borrowBook(id);
renderBooks();
}

window.giveBack=id=>{
returnBook(id);
renderBooks();
}

window.removeBook=id=>{
deleteBook(id);
renderBooks();
}

window.editBook=id=>{

const b=getAllBooks().find(x=>x.id===id);

document.getElementById("editId").value=b.id;
document.getElementById("editTitle").value=b.title;
document.getElementById("editAuthor").value=b.author;
document.getElementById("editIsbn").value=b.isbn;
document.getElementById("editCategory").value=b.category;
document.getElementById("editQuantity").value=b.quantity;

}

document.getElementById("addBookForm")?.addEventListener("submit",e=>{

e.preventDefault();

const file=document.getElementById("coverimg").files[0];

const reader=new FileReader();

reader.onload=()=>{

addBook({
title:title.value,
author:author.value,
isbn:isbn.value,
category:category.value,
quantity:quantity.value,
coverimg:reader.result
});

renderBooks();

};

if(file) reader.readAsDataURL(file);
else reader.onload();

});

document.getElementById("editBookForm")?.addEventListener("submit",e=>{

e.preventDefault();

updateBook(Number(editId.value),{
title:editTitle.value,
author:editAuthor.value,
isbn:editIsbn.value,
category:editCategory.value,
quantity:editQuantity.value
});

renderBooks();

});

document.getElementById("searchBtn")?.addEventListener("click",()=>{

renderBooks(searchBooks(searchInput.value));

});

document.getElementById("showAllBtn")?.addEventListener("click",()=>{

renderBooks();

});

function renderBorrowed(){

const div=document.getElementById("borrowedBooksContainer");

if(!div) return;

div.innerHTML="";

getBorrowedBooks().forEach(b=>{

div.innerHTML+=`<p>${b.title} (${b.count})</p>`;

});

}

renderBooks();
renderBorrowed();