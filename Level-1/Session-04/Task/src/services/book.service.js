const { books } = require("../models/book.model");
let nextId = books.length + 1;
exports.create = (data) => {
  //TODO: Write your logic here.
  
  if(!data.title || !data.author || !data.year){
    throw new Error("Title , author and year are required");
    }
  if(typeof data.year !== "number"){
    throw new Error("Year must be a num")
    }

    const book = {
      id: nextId ++,
      title: data.title,
      author: data.author,
      year: data.year,
      available: data.available !== undefined ? data.available : true,
    }; 
    
    books.push(book)
    return book;
    
};

exports.findAll = () => {
  //TODO: Write your logic here.
    
    return books;
  
};

exports.findById = (id) => {
  const bookId = Number(id);
  return books.find((book) => book.id === bookId);
};

exports.update = (id, data) => {
  //TODO: Write your logic here.
    const Update = exports.findById(id)
    if(!Update){
      throw new Error("book not found");
      
    }
    if(data.year !== undefined &&  typeof data.year !== "number" ){
      throw new Error("year must be a num");
      
    }

    const updateBoook = books.update(data)
    return updateBoook;
  
};

exports.delete = (id) => {
  //TODO: Write your logic here.
    const bookid = Number(id)
   const index = books.findIndex((book) => book.id === bookid)
    if(index === -1){
      throw new Error("book not found");
      
    }
    
    return books.splice(index ,1);
  

};
