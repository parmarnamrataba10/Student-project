


import studentModel from "../model/student.model.js";
import HttpError from "../middleware/HttpError.js";

const registerStudent = async (req, res, next) => {
  try {
    const { name, lastName, email, course, phoneNumber } = req.body;

    const student = {
      name,
      lastName,
      email,
      grId: new Date().getTime(),
      course,
      phoneNumber,
    };

    const newStudent = new studentModel(student);

    await newStudent.save();

    res.status(201).json({
      success: true,
      message: "student data added successfully",
      newStudent,
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
};



export default { registerStudent};