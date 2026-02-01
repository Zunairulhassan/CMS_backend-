import TeacherCartModel from '../model/teacherCart.Model.js';
export const addTeacherCart = async (req, res) => {
    try {
        const userId = req.userId || req.body.userId;
        const {
            department,
            teacherName,
            subjectDescription,
            email,
            phoneNo,
            joiningDate,
            avatar,
            message
        } = req.body;

        if (
            !userId ||
            !department || !teacherName ||
            !subjectDescription || !email || !phoneNo ||
            !joiningDate || !avatar || !message
        ) {
            return res.status(400).json({
                message: "Please fill all required fields",
                error: true,
                success: false
            });
        }

        // duplicate check
        const conflictTeacher = await TeacherCartModel.findOne({
            $or: [
                { email },
                { phoneNo },
                {
                    $and: [{ department }, { teacherName }]
                }
            ]
        });

        if (conflictTeacher) {
            return res.status(409).json({
                message: "Teacher already exists",
                error: true,
                success: false
            });
        }

        const teacher = await TeacherCartModel.create({
            userId,
            department,
            teacherName,
            subjectDescription,
            email,
            phoneNo,
            joiningDate,
            avatar,
            message
        });

        return res.status(201).json({
            message: "Teacher added successfully",
            success: true,
            teacherId: teacher._id,   // 🔥 THIS ID WILL BE USED IN LECTURE
            data: teacher
        });

    } catch (error) {
        console.error("[addTeacherCart] ERROR:", error);
        return res.status(500).json({
            message: error.message,
            stack: error.stack,
            error: true,
            success: false,
            debug: { userId: req.userId || null, body: req.body }
        });
    }
};

export const getTeacherCartInfo = async (req, res) => {
    try {
        const teacherCartId = req.params.id;
        if (!teacherCartId) {
            return res.status(400).json({
                message: "Teacher id is Required",
                error: true,
                success: false
            })
        }
        const teacherCart = await TeacherCartModel.findById(teacherCartId);
        if (!teacherCart) {
            return res.status(400).json({
                message: "invalid data",
                error: true,
                success: false
            })
        }

        return res.status(200).json({
            message: "data fatched process successfully",
            error: false,
            success: true,
            teacherCart
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message || "data invalid",
            error: true,
            success: false
        })
    }
}


export const updateTeacherCartInfo = async (req, res) => {
    try {
        const userId = req.userId;
        const teacherId = req.params.id;

        if (!teacherId) {
            return res.status(400).json({
                message: "Teacher cart id is not found",
                error: true,
                success: false
            })
        }

        const teacherCart = await TeacherCartModel.findOne({
            _id: teacherId,
            userId
        });

        if (!teacherCart) {
            return res.status(404).json({
                message: "teacher not found",
                error: true,
                success: false
            })
        };

        const {
            department,
            teacherName,
            subjectDescription,
            email,
            phoneNo,
            joiningDate,
            avatar,
            message
        } = req.body;

        const updateData = await TeacherCartModel.findByIdAndUpdate(
            teacherId,
            {
                department: department || teacherCart.department,
                teacherName: teacherName || teacherCart.teacherName,
                subjectDescription: subjectDescription || teacherCart.subjectDescription,
                email: email || teacherCart.email,
                phoneNo: phoneNo || teacherCart.phoneNo,
                joiningDate: joiningDate || teacherCart.joiningDate,
                avatar: avatar || teacherCart.avatar,
                message: message || teacherCart.message
            },
            { new: true }
        );

        return res.status(200).json({
            message: "Data updated successfully",
            data: updateData,
            error: false,
            success: true
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message || "error accured",
            error: true,
            success: false
        })
    }
}


export const deleteTeacherCartInfo = async (req, res) => {
    try {
        const userId = req.userId; // middleware se aayega
        const teacherId = req.params.id;

        if (!teacherId) {
            return res.status(400).json({
                message: "Teacher cart ID is required",
                error: true,
                success: false
            });
        }

        const deletedTeacherCart = await TeacherCartModel.findOneAndDelete({
            _id: teacherId,
            userId
        });

        if (!deletedTeacherCart) {
            return res.status(404).json({
                message: "Teacher cart not found",
                error: true,
                success: false
            });
        }

        return res.status(200).json({
            message: "Teacher cart deleted successfully",
            error: false,
            success: true,
            data: deletedTeacherCart
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message,
            error: true,
            success: false
        });
    }
};

export const getTeachers = async (req, res) => {
    try {
        const userId = req.userId;
        const teachers = await TeacherCartModel.find({ userId });

        return res.status(200).json({
            message: "Teachers fetched successfully",
            success: true,
            data: teachers
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message,
            error: true,
            success: false
        });
    }
};
