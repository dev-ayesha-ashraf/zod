import { z } from 'zod'

const phoneRegex = new RegExp(
  /^([+]?[\s0-9]+)?(\d{3}|[(]?[0-9]+[)])?([-]?[\s]?[0-9])+$/
);

export const usernameValidation = z
    .string()
    .min(3, "username must be atleast 3 characters long")
    .max(20, "Username must be smaller than 20 characters")
    .regex(/^[a-zA-Z0-9]+$/, "username must not contain any special characters");

export const emailValidation = z
    .string()
    .email({ message: "Invalid Email Address" })

export const BirthDateValidation = z
    .coerce.date()
    .max(new Date(), { message: "Birthdate cannot be in the future." })
    .min(new Date("1900-01-01"), { message: "Birthdate is too old." });

export const signUpSchema = z.object({
    username: usernameValidation,
    email: emailValidation,
    birthdate: BirthDateValidation,
    phone: z.string().regex(phoneRegex, 'Invalid Number!'),
    password: z.string().min(6, { message: "Password must be atleast 6 characters long" }),
    gender: z.enum(["male", "female", "other"]),
    url: z.string().url().optional()
})