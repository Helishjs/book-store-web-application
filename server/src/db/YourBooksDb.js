const mongoose = require('mongoose');
const {Schema} = mongoose;

const book = new Schema({
    userId:{
        type:Schema.Types.ObjectId,
        ref: "User",
        require:true
    },
    bookId:{
        type:Schema.Types.ObjectId,
        ref:"Book",
        require:true
    },
    purchasedDate:{
        type:Date,
        default:Date.now(),
    },
    status:{
        type:String,
        enum:["purchased", "not purchased"],
        default: "not purchased",
    },
    deleteAt:{
        type:Date,
        default: null
    },
    softDelete:{
        type:Boolean,
        default:false
    }
});
const YourBooks = mongoose.model("yourbook",book);
module.exports = YourBooks;