import {getAllBooks} from "./book.js";

const BORROWED="borrowed_books";
const BOOKS="library_books";

function saveBooks(b){
localStorage.setItem(BOOKS,JSON.stringify(b));
}

function getBorrowed(){
return JSON.parse(localStorage.getItem(BORROWED)) || [];
}

function saveBorrowed(b){
localStorage.setItem(BORROWED,JSON.stringify(b));
}

export function borrowBook(id){

const books=getAllBooks();
const borrowed=getBorrowed();

const book=books.find(b=>b.id===id);

if(book.quantity===0)
throw Error("All copies are borrowed");

book.quantity--;

const index=borrowed.findIndex(b=>b.id===id);

if(index!==-1){

borrowed[index].count++;

}else{

borrowed.push({id:book.id,title:book.title,count:1});

}

saveBooks(books);
saveBorrowed(borrowed);

}

export function returnBook(id){

const books=getAllBooks();
const borrowed=getBorrowed();

const book=books.find(b=>b.id===id);
const b=borrowed.find(x=>x.id===id);

if(book.quantity<book.total)
book.quantity++;

b.count--;

saveBooks(books);
saveBorrowed(borrowed.filter(x=>x.count>0));

}

export function getBorrowedBooks(){
return getBorrowed();
}