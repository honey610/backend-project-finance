import Finance from "../models/financial.model.js";

export const createRecord = async (req, res) => {
    try{
        const {amount,type,category,date,notes}=req.body;

        const record =await Finance.create({
            createdBy:req.user._id,
            amount,
            type,
            category,
            date,
            notes
        });

        res.status(201).json({
            success:true,
            message:"Record created successfully",
            record  
        })

    }catch(err){
        res.status(500).json({
            success:false,
            message:err.message
        })

    }

}

export const getRecords = async (req, res) => {
    try{
       const{type,
      category,
      startDate,
      endDate,
      page = 1,
      limit = 10,
      search,}=req.query;

        const query = { createdBy: req.user._id, isDeleted: false };
        if (type) query.type = type;
        if (category) query.category = category;
        if (startDate || endDate) {
          query.date = {};
          if (startDate) query.date.$gte = new Date(startDate);
          if (endDate) query.date.$lte = new Date(endDate);
        }
        if (search) {
          query.$or = [
            { amount: { $regex: search, $options: "i" } },
            { category: { $regex: search, $options: "i" } },
            { notes: { $regex: search, $options: "i" } },
          ];
        }
        const records = await Finance.find(query)
            .sort({ date: -1 })
            .skip((page - 1) * limit)
            .limit(limit);
        const total = await Finance.countDocuments(query);
        res.status(200).json({
            success:true,
            records,
            total,
            page:Number(page),
            pages:Math.ceil(total/limit)
        })

    }catch(err){
        res.status(500).json({
            success:false,
            message:err.message
        })

    
    }
}

export const getRecordById = async (req, res) => {
    try{
        const record=await Finance.findOne({
            _id:req.params.id,
            createdBy:req.user._id,
            isDeleted:false
        
        })
        if(!record){
            return res.status(404).json({
                success:false,
                message:"Record not found"
            })
        }
        res.status(200).json({
            success:true,
            record
        })
    }catch(err){
res.status(500).json({
            success:false,
            message:err.message
        })
    }

}

export const updateRecord=async(req,res)=>{
    try{
        const record=await Finance.findOneAndUpdate({
            _id:req.params.id,
            createdBy:req.user._id,
            isDeleted:false
        },{
            $set:req.body
        },{
            new:true
        })
        if(!record){
            return res.status(404).json({
                success:false,
                message:"Record not found"
            })
        }
        res.status(200).json({
            success:true,
            message:"Record updated successfully",
            record
        })

    }catch(err){
res.status(500).json({
      success: false,
      message: error.message,
    });
    }

}

export const deleteRecord = async (req, res) => {
  try {
    const record = await Financial.findOne({
      _id: req.params.id,
      isDeleted: false,
      createdBy: req.user._id,
    });

    if (!record) {
      return res.status(404).json({
        success: false,
        message: "Record not found",
      });
    }

    record.isDeleted = true;
    await record.save();

    res.status(200).json({
      success: true,
      message: "Record deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};