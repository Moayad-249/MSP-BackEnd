const service = require("../services/book.service");

exports.createBook = (req, res, next) => {
  //TODO: Write your logic here.
  try{
    const CreateBook = service.create(req.body)
    return res.status(201).json({
      success: true,
      message: "book created successfully",
      data: CreateBook ,
    });
  }
  catch(err){
    next(err);
  }
};

exports.getAll = (req, res, next) => {
  //TODO: Write your logic here.
  try{
    const GetAll = service.findAll()
    return res.status(200).json({
      success: true,
      message: "",
      data: GetAll, 
    });
  }
  catch(err){
    next(err);
  }
};

exports.getOne = (req, res, next) => {
  try {
    const book = service.findById(req.params.id);
    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found.",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Book retrieved successfully.",
      data: book,
    });
  } catch (err) {
    next(err);
  }
};

exports.updateBook = (req, res, next) => {
  //TODO: Write your logic here.
  try{
    const UpdateBook = service.update(req.params.id, req.body)
     return res.status(200).json({
      success: true,
      message: "Book updated successfully.",
      data: UpdateBook,
    });
  }
  catch (err){
    next(err);
  }
};

exports.deleteBook = (req, res, next) => {
  //TODO: Write your logic here.
  try{
    const Deletebook = service.delete(req.params.id)
     return res.status(200).json({
      success: true,
      message: "Book deleted successfully.",
      data: Deletebook,
    });
  }
  catch(err){
    next(err);
  }
};
