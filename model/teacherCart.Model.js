import mongoose from "mongoose";

const teacherCartSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    department: { type: String, required: true },
    teacherName: { type: String, required: true },
    subjectDescription: { type: String, required: true },

    email: {
        type: String,
        required: true,
        unique: true
    },
    phoneNo: {
        type: String,
        required: true,
        unique: true
    },

    joiningDate: { type: Date, required: true },

    avatar: {
        type: String,
        default: "https://example.com/default-avatar.png"
    },

    message: { type: String, required: true }
}, { timestamps: true });

const TeacherCartModel = mongoose.model("Teacher", teacherCartSchema);
export default TeacherCartModel;
