import LactureCartModel from '../model/lactureCart.model.js';
import TeacherCartModel from '../model/teacherCart.Model.js';

export const addLactureCart = async (req, res) => {
  try {
    const userId = req.userId || req.body.userId;
    const {
      department, teacherId, symester, day,
      lacture, startTime, endTime,
      roomNumber, subject, message
    } = req.body;

    if (
      !department || !teacherId || !symester ||
      !day || !lacture || !startTime ||
      !endTime || !roomNumber || !subject || !message
    ) {
      return res.status(400).json({ message: "All fields required" });
    }

    // 🔥 Teacher exists?
    const teacher = await TeacherCartModel.findById(teacherId);
    if (!teacher) {
      return res.status(404).json({
        message: "Teacher not found"
      });
    }

    // conflict check
    const conflictLecture = await LactureCartModel.findOne({
      day,
      $and: [
        { $or: [{ roomNumber }, { teacherId }] },
        {
          startTime: { $lt: endTime },
          endTime: { $gt: startTime }
        }
      ]
    });

    if (conflictLecture) {
      return res.status(409).json({
        message: "Teacher or room already occupied"
      });
    }

    const lecture = await LactureCartModel.create({
      userId,
      department,
      teacherId,
      symester,
      day,
      lacture,
      startTime,
      endTime,
      roomNumber,
      subject,
      message
    });

    return res.status(201).json({
      message: "Lecture added successfully",
      data: lecture
    });

  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};


export const getLactureCartInfo = async (req, res) => {
  try {
    const lactureCartId = req.params.id; // ✅ params se id

    // 🔴 ID missing
    if (!lactureCartId) {
      return res.status(400).json({
        message: "Lecture id is required",
        error: true,
        success: false
      });
    }

    const lactureCartInfo = await LactureCartModel.findById(lactureCartId).populate("teacherId");

    if (!lactureCartInfo) {
      return res.status(404).json({
        message: "Lecture not found",
        error: true,
        success: false
      });
    }

    return res.status(200).json({
      message: "Lecture fetched successfully",
      data: lactureCartInfo,
      error: false,
      success: true
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message,
      error: true,
      success: false
    });
  }
};


export const updateLactureCart = async (req, res) => {
  try {
    const userId = req.userId;
    const lactureCartId = req.params.id;

    if (!lactureCartId) {
      return res.status(400).json({
        message: "Lacture Id is not found",
        error: true,
        success: false
      })
    }
    const LatrueCart = await LactureCartModel.findOne({
      _id: lactureCartId,
      userId
    });

    if (!LatrueCart) {
      return res.status(404).json({
        message: "Lacture not found",
        error: true,
        success: false
      })
    }

    const updateLatureCart = await LactureCartModel.findByIdAndUpdate(
      lactureCartId,
      {
        department: req.body.department,
        teacherId: req.body.teacherId,
        symester: req.body.symester,
        day: req.body.day,
        lacture: req.body.lacture,
        startTime: req.body.startTime,
        endTime: req.body.endTime,
        roomNumber: req.body.roomNumber,
        subject: req.body.subject,
        message: req.body.message
      },
      { new: true }
    ).populate("teacherId")

    // ... existing update code ...
    return res.status(200).json({
      message: "Lecture updated successfully",
      data: updateLatureCart,
      error: false,
      success: true
    })
  } catch (error) {
    return res.status(500).json({
      message: error.message || "Error accured",
      error: true,
      success: false
    })
  }
}

export const deleteLactureCart = async (req, res) => {
  try {
    const userId = req.userId;
    const lactureCartId = req.params.id;

    if (!lactureCartId) {
      return res.status(400).json({
        message: "Lecture ID is required",
        error: true,
        success: false
      });
    }

    const deletedLecture = await LactureCartModel.findOneAndDelete({
      _id: lactureCartId,
      userId
    });

    if (!deletedLecture) {
      return res.status(404).json({
        message: "Lecture not found",
        error: true,
        success: false
      });
    }

    return res.status(200).json({
      message: "Lecture deleted successfully",
      error: false,
      success: true,
      data: deletedLecture
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
      error: true,
      success: false
    });
  }
};


export const getAllLactures = async (req, res) => {
  try {
    const lectures = await LactureCartModel.find().populate("teacherId").sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Lectures fetched successfully",
      data: lectures,
      lectures: lectures, // For compatibility with frontend expecting .lectures
      success: true,
      error: false
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
      success: false,
      error: true
    });
  }
};
