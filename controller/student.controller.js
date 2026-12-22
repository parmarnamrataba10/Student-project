import studentModel from "../model/student.model.js";
import HttpError from "../middleware/HttpError.js";

const registerStudent = async (req, res, next) => {
  try {
    const { firstName, lastName, email, course, phoneNumber } = req.body;

    const student = {
      firstName,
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
      message: "student added successfully",
      newStudent,
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
};

const add = async (req, res, next) => {
  try {
    const { firstName, lastName, email, course, phoneNumber } = req.body;

    const newStudent = await studentModel.create({
      firstName,
      lastName,
      email,
      course,
      phoneNumber,
    });

    res.status(201).json({
      success: true,
      message: "student added successfully",
      newStudent,
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
};

const allStudents = async (req, res, next) => {
  try {
    const studentsList = await studentModel.find({});

    if (studentsList.length === 0) {
      next(new HttpError("student data not found", 404));
    }

    res.status(200).json({
      success: true,
      message: "student data fetch",
      studentsList,
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
};

const getStudentByID = async (req, res, next) => {
  try {
    const id = req.params.id;

    const student = await studentModel.findById(id);

    if (!student) {
      next(new HttpError("student not found ", 404));
    }

    res.status(200).json({ success: true, message: "student found", student });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
};

const studentDeleteById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const student = await studentModel.findByIdAndDelete(id);

    if (!student) {
      return next(new HttpError("Student not found", 404));
    }

    res.status(200).json({
      success: true,
      message: "Student deleted successfully",
      student,
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
};

const deleteAll = async (req, res, next) => {
  try {
    const result = await studentModel.deleteMany({});

    res.status(200).json({
      success: true,
      message: "Student list deleted successfully",
      deletedCount: result.deletedCount,
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
};

const updateStudent = async (req, res, next) => {
  try {
    const { id } = req.params;

    const updatedStudent = await studentModel.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updatedStudent) {
      return next(new HttpError("Student not found", 404));
    }

    res.status(200).json({
      success: true,
      message: "Student updated successfully",
      updatedStudent,
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
};

const manualUpdate = async (req, res, next) => {
  try {
    const { id } = req.params;

    const studentUpdate = await studentModel.findById(id);

    if (!studentUpdate) {
      return next(new HttpError("Student not found", 404));
    }

    const update = Object.keys(req.body);

    const allowedField = ["name", "lastName", "email", "course", "phoneNumber"];

    if (update.length === 0) {
      return next(new HttpError("Please provide fields to update", 400));
    }

    const isValidUpdates = update.every((field) =>
      allowedField.includes(field),
    );

    if (!isValidUpdates) {
      return next(new HttpError("Only allowed fields can be updated", 400));
    }

    update.forEach((field) => {
      studentUpdate[field] = req.body[field];
    });

    await studentUpdate.save();

    res.status(200).json({
      success: true,
      message: "Student data updated successfully",
      studentUpdate,
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
};

export default {
  registerStudent,
  add,
  allStudents,
  getStudentByID,
  studentDeleteById,
  deleteAll,
  updateStudent,
  manualUpdate,
};
