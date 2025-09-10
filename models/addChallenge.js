const mongoose = require("mongoose")

const addChallangeSchema = new mongoose.Schema({

    startDate:{
        type:Date,required:true
    },
    endDate:{
        type:Date,required:true
    },
    timesPerDay:{
        type:Number,required:true
    },
    daysWeek:{
        type:String,required:true
    },
    ChallengeId:{
        type:Number,required:true
    },
    stretegy:{
        type:String,required:true
    },
    logs: [
    {
      completedAt: { type: Date, default: Date.now }, // when user logged it
      note: { type: String } // optional comment
    }
  ]
})

module.exports = mongoose.model('AddChallenge',addChallangeSchema)
