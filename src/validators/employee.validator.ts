import * as yup from 'yup';
import { calculateAge } from '../utils/common';

export const employeeSchema = yup.object({
    name: yup
        .string()
        .required("Name is required")
        .min(6, "Name must be at least 6 characters")
        .max(32, "Name must not exceed 32 characters"),

    dob: yup
        .string()
        .required("Date of Birth is required")
        .test(
            "age",
            "Employee must be at least 16 years old and not exceed 60 years old",
            (value) => {
                if (!value) return false;
                const age = calculateAge(value);
                return age >= 16 && age <= 60;
            }
        ),

    gender: yup
        .boolean()
        .required("Gender is required"),

    email: yup
        .string()
        .email("Invalid email")
        .required("Email is required"),

    address: yup
        .string()
        .required("Address is required")
        .min(10, "Address must be at least 10 characters")
        .max(128, "Address must not exceed 128 characters"),
});
