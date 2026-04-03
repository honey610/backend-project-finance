import Joi from "joi";

export const createRecordValidation = Joi.object({
    amount:Joi.number().positive().required().messages({
        "number.base": "Amount must be a number",
        "number.positive": "Amount must be greater than 0",
        "any.required": "Amount is required"
    }),
     type: Joi.string().valid("income", "expense").required().messages({
    "any.only": "Type must be either income or expense",
    "any.required": "Type is required",
  }),

  category: Joi.string().trim().min(2).required().messages({
    "string.empty": "Category is required",
    "string.min": "Category must be at least 2 characters",
    "any.required": "Category is required",
  }),

  date: Joi.date().optional(),

  notes: Joi.string().allow("").optional(),
    })

export const updateRecordValidation = Joi.object({
  amount: Joi.number().positive().optional(),
  type: Joi.string().valid("income", "expense").optional(),
  category: Joi.string().trim().min(2).optional(),
  date: Joi.date().optional(),
  notes: Joi.string().allow("").optional(),
});