
const router = require('express').Router()
const Lead = require('../models/Lead')

router.get('/', async(req,res)=>{

 const funnel = await Lead.aggregate([
   {$group:{_id:"$status",count:{$sum:1}}}
 ])

 const total = await Lead.countDocuments()
 const converted = await Lead.countDocuments({status:"CONVERTED"})

 res.json({
   funnel,
   conversionRate: total ? converted/total : 0
 })
})

module.exports = router
