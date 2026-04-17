const KEY="library_books";

export function getAllBooks(){
return JSON.parse(localStorage.getItem(KEY)) || [];
}

function save(books){
localStorage.setItem(KEY,JSON.stringify(books));
}

// add book
export function addBook(data){

const books=getAllBooks();

if(books.some(b=>b.isbn===data.isbn))
throw Error("ISBN must be unique");

books.push({
id: Date.now(),
title:data.title,
author:data.author,
isbn:data.isbn,
category:data.category,
quantity:Number(data.quantity),
total:Number(data.quantity),
coverimg:data.coverimg
});

save(books);

}
//

/*! delete book */
export function deleteBook(id){

const books=getAllBooks().filter(b=>b.id!==id);

save(books);

}

export function updateBook(id,data){

const books=getAllBooks();

const newBooks=books.map(b=>{

if(b.id===id){

return {...b,...data};

}

return b;

});

save(newBooks);

}

export function searchBooks(text){

const value=text.toLowerCase();

return getAllBooks().filter(b=>

b.title.toLowerCase().includes(value) ||
b.author.toLowerCase().includes(value) ||
b.category.toLowerCase().includes(value)

);

}