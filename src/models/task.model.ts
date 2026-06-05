import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: String,
    completed: {
        type: Boolean,
        default: false
    },
    dueDate: Date,
    userId: {
        type: String,
        required: true,
        index: true,
    }
},
    { timestamps: true });

const Task =
    mongoose.models.Task ||
    mongoose.model("Task", taskSchema);

export default Task;