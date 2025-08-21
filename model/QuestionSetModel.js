const { mongoose } = require("mongoose");

const questionSetSchema = new mongoose.Schema({
    title : { 
     type: String,
     require: true,
    },
    questions : [{
        questionText: {
            type: String,
            required: true,
        },
        
        choices: [{
            Label: {
                type: String,
                required: true,
            },
            text: {
                type: String,
                required: true,
            },

            correctAnswer: {
        type: Boolean,
        default: false,
    },
        }],
    }],
    correctAnswer: {
        type: String,
        required: true,
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
});

const QuestionSet = mongoose.model("QuestionSet", questionSetSchema);
module.exports = QuestionSet;
