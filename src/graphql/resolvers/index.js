const bcrypt = require("bcryptjs");
const User = require("../../models/User");
const Employee = require("../../models/Employee");
const { signToken } = require("../../utils/jwt");

module.exports = {
    Query: {
        login: async (_, { usernameOrEmail, password }) => {
            // Find by username OR email
            const user = await User.findOne({
                $or: [{ username: usernameOrEmail }, { email: usernameOrEmail }]
            });

            if (!user) {
                throw new Error("Invalid credentials");
            }

            const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) {
                throw new Error("Invalid credentials");
            }

            const token = signToken(user);

            return {
                token,
                user,
                message: "Login successful"
            };
        },

        getAllEmployees: async () => {
            return await Employee.find();
        },

        getEmployeeById: async (_, { eid }) => {
            const employee = await Employee.findById(eid);
            if (!employee) throw new Error("Employee not found");
            return employee;
        },

        searchEmployees: async (_, { designation, department }) => {
            // If neither provided, return all
            if (!designation && !department) {
                return await Employee.find();
            }

            const filter = {};
            if (designation) filter.designation = designation;
            if (department) filter.department = department;

            // This matches “or” behavior if both given:
            if (designation && department) {
                return await Employee.find({ $or: [{ designation }, { department }] });
            }

            return await Employee.find(filter);
        },
    },

    Mutation: {
        signup: async (_, { username, email, password }) => {
            // Basic validation
            if (!username || !email || !password) {
                throw new Error("All fields are required");
            }
            if (password.length < 6) {
                throw new Error("Password must be at least 6 characters");
            }

            // Enforce unique username/email
            const existing = await User.findOne({
                $or: [{ username }, { email }]
            });

            if (existing) {
                if (existing.username === username) throw new Error("Username already exists");
                if (existing.email === email) throw new Error("Email already exists");
                throw new Error("User already exists");
            }

            const hashed = await bcrypt.hash(password, 10);

            const user = await User.create({
                username,
                email,
                password: hashed
            });

            const token = signToken(user);

            return {
                token,
                user,
                message: "Signup successful"
            };
        },

        addEmployee: async (_, args) => {
            const {
                first_name,
                last_name,
                email,
                gender,
                designation,
                salary,
                date_of_joining,
                department,
                employee_photo
            } = args;

            if (salary < 1000) {
                throw new Error("Salary must be >= 1000");
            }

            const existing = await Employee.findOne({ email });
            if (existing) {
                throw new Error("Employee email already exists");
            }

            const employee = await Employee.create({
                first_name,
                last_name,
                email,
                gender,
                designation,
                salary,
                date_of_joining,
                department,
                employee_photo
            });

            return employee;
        },

        updateEmployee: async (_, { eid, ...updates }) => {
            // If salary is provided, enforce >= 1000
            if (updates.salary != null && updates.salary < 1000) {
                throw new Error("Salary must be >= 1000");
            }

            // If date_of_joining provided as string, convert to Date
            if (updates.date_of_joining) {
                updates.date_of_joining = new Date(updates.date_of_joining);
            }

            const updated = await Employee.findByIdAndUpdate(
                eid,
                { $set: updates },
                { new: true, runValidators: true }
            );

            if (!updated) throw new Error("Employee not found");

            return updated;
        },

        deleteEmployee: async (_, { eid }) => {
            const deleted = await Employee.findByIdAndDelete(eid);
            if (!deleted) throw new Error("Employee not found");
            return true;
        },
    }
};