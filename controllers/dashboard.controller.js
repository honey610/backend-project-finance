import Finance from "../models/financial.model.js";


export const getDashBoardSummary=async(req,res)=>{
    try{
        const userFilter={
            isDeleted:false,
            createdBy:req.user._id
        }

        const totals=await Finance.aggregate([
            {
                $match:userFilter
            },
            {
                $group:{
                    _id:"$type",
                    totalAmount:{$sum:"$amount"}
                }
            }
        ])

        let totalIncome = 0;
    let totalExpenses = 0;

    totals.forEach((item) => {
      if (item._id === "income") totalIncome = item.total;
      if (item._id === "expense") totalExpenses = item.total;
    });

    const netBalance = totalIncome - totalExpenses;

     res.status(200).json({
      success: true,
      data: {
        totalIncome,
        totalExpenses,
        netBalance,
      },
    });
        

    }catch(err){
        res.status(500).json({
            success:false,
            message:err.message
        })
    }
}

export const getCategoryBreakdown=async(req,res)=>{
    try{
        const breakdown = await Finance.aggregate([
      {
        $match: {
          isDeleted: false,
          createdBy: req.user._id,
        },
      },
      {
        $group: {
          _id: "$category",
          total: { $sum: "$amount" },
        },
      },
      {
        $project: {
          _id: 0,
          category: "$_id",
          total: 1,
        },
      },
      { $sort: { total: -1 } },
    ]);

    res.status(200).json({
      success: true,
      data: breakdown,
    });

    }catch(err){
        res.status(500).json({
            success:false,
            message:err.message
        })
    }
}

export const getRecentActivity = async (req, res) => {
  try {
    const recent = await Finance.find({
      isDeleted: false,
      createdBy: req.user._id,
    })
      .sort({ date: -1 })
      .limit(5);

    res.status(200).json({
      success: true,
      data: recent,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getMonthlyTrends = async (req, res) => {
  try {
    const trends = await Finance.aggregate([
      {
        $match: {
          isDeleted: false,
          createdBy: req.user._id,
        },
      },
      {
        $group: {
          _id: {
            year: { $year: "$date" },
            month: { $month: "$date" },
            type: "$type",
          },
          total: { $sum: "$amount" },
        },
      },
      { $sort: { "_id.year": 1, "_id.month": 1 } },
    ]);

    res.status(200).json({
      success: true,
      data: trends,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};