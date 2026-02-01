import mongoose from "mongoose";

const lactureCartSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    department: { type: String, required: true },

    teacherId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Teacher",   // 🔥 SAME MODEL NAME
        required: true
    },

    symester: { type: String, required: true },
    day: { type: String, required: true },
    lacture: { type: Number, required: true },
    startTime: { type: String, required: true },
    endTime: { type: String, required: true },
    roomNumber: { type: Number, required: true },
    subject: { type: String, required: true },
    message: { type: String, required: true }

}, { timestamps: true });

const LactureCartModel = mongoose.model("LactureCart", lactureCartSchema);
export default LactureCartModel;
