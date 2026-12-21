import Joi from "joi";

export const carValidator = Joi.object({
    brand: Joi.string()
        .trim()
        .min(1)
        .max(20)
        .pattern(/^[A-Za-z]+$/)
        .required()
        .messages({
            "string.empty": "Введіть марку автомобіля",
            "string.max": "Максимум 20 символів",
            "string.pattern.base": "Використовуйте тільки латинські літери",
            "any.required": "Марка автомобіля обов'язкова"
        }),

    price: Joi.number()
        .min(0)
        .max(1000000)
        .integer()
        .required()
        .messages({
            "number.base": "Введіть правильну ціну",
            "number.min": "Ціна не може бути від'ємною",
            "number.max": "Максимальна ціна 1000000",
            "number.integer": "Ціна повинна бути цілим числом",
            "any.required": "Ціна обов'язкова"
        }),

    year: Joi.number()
        .integer()
        .min(1990)
        .max(2026)
        .required()
        .messages({
            "number.base": "Введіть правильний рік",
            "number.min": "Мінімальний рік 1990",
            "number.max": "Максимальний рік 2026",
            "number.integer": "Рік повинен бути цілим числом",
            "any.required": "Рік обов'язковий"
        })
});
