import Joi from 'joi';

const createGroupValidation = async (req, res, next) => {
  const schema = Joi.object({
    name: Joi.string().required(),
    turn_id: Joi.number().required(),
    theme_id: Joi.number().required(),
    student_ids: Joi.array().items(Joi.string()).min(1).required()
  });

  try {
    await schema.validateAsync(req.body, { abortEarly: false });
    next();
  } catch (error) {
    res.status(422).json({ message: error.message });
  }
};

export const groupValidation = {
  createGroupValidation
};
