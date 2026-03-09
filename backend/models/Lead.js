
const mongoose = require('mongoose')

const schema = new mongoose.Schema({
 name:String,
 phone:String,
 source:String,
 status:{
  type:String,
  enum:['NEW','CONTACTED','INTERESTED','CONVERTED','LOST'],
  default:'NEW'
 },
 tags:[String],
 assignedTo:{type:mongoose.Schema.Types.ObjectId,ref:'User'},
 nextFollowUpAt:Date
},{timestamps:true})

schema.index({status:1})
schema.index({source:1})

module.exports = mongoose.model('Lead',schema)
