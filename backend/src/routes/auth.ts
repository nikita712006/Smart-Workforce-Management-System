import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import pool from "../db";

const router = express.Router();

router.post("/signup", async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Required Fields Validation
    if (!name || !email || !password || !role) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    // Name Validation
    if (name.trim().length < 3) {
      return res.status(400).json({
        message: "Name must be at least 3 characters",
      });
    }

    if (name.trim().length > 50) {
      return res.status(400).json({
        message: "Name cannot exceed 50 characters",
      });
    }

    // Role Validation
    const validRoles = [
      "SUPER_USER",
      "MANAGER",
      "DEVELOPER",
    ];

    if (!validRoles.includes(role)) {
      return res.status(400).json({
        message: "Invalid role selected",
      });
    }

    // Email Validation
    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return res.status(400).json({
        message: "Invalid email format",
      });
    }

    // Password Validation
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    if (!passwordRegex.test(password)) {
      return res.status(400).json({
        message:
          "Password must contain uppercase, lowercase, number, special character and minimum 8 characters",
      });
    }

    // Duplicate Email Validation
    const [existingUsers]: any = await pool.query(
      "SELECT * FROM users WHERE email = ?",
      [email]
    );

    if (existingUsers.length > 0) {
      return res.status(400).json({
        message: "Email already exists",
      });
    }

    // Password Hashing
    const hashedPassword = await bcrypt.hash(
      password,
      10
    );

    // Insert User
    await pool.query(
      "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
      [name, email, hashedPassword, role]
    );

    res.status(201).json({
      message: "User registered successfully",
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Signup failed",
    });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Required Fields Validation
    if (!email || !password) {
      return res.status(400).json({
        message: "Email and Password are required",
      });
    }

    // Email Validation
    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return res.status(400).json({
        message: "Invalid email format",
      });
    }

    const [rows]: any = await pool.query(
      "SELECT * FROM users WHERE email = ?",
      [email]
    );

    if (rows.length === 0) {
      return res.status(401).json({
        message: "User not found",
      });
    }

    const user = rows[0];

    const validPassword = await bcrypt.compare(
      password,
      user.password
    );

    if (!validPassword) {
      return res.status(401).json({
        message: "Invalid password",
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role,
      },
      "mysecretkey",
      {
        expiresIn: "1h",
      }
    );
    
    res.json({
  message: "Login successful",
  token,
  role: user.role,
  name: user.name,
  userId: user.id,
});

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Login failed",
    });
  }
});
router.put(
  "/reset-password",
  async (req, res) => {
    try {
      const { email, newPassword } =
        req.body;

      if (!email || !newPassword) {
        return res.status(400).json({
          message:
            "Email and New Password are required",
        });
      }

      const [users]: any =
        await pool.query(
          "SELECT * FROM users WHERE email = ?",
          [email]
        );

      if (users.length === 0) {
        return res.status(404).json({
          message: "User not found",
        });
      }

      const hashedPassword =
        await bcrypt.hash(
          newPassword,
          10
        );

      await pool.query(
        `
        UPDATE users
        SET password = ?
        WHERE email = ?
        `,
        [hashedPassword, email]
      );

      res.json({
        message:
          "Password updated successfully",
      });

    } catch (error) {
      console.error(error);

      res.status(500).json({
        message:
          "Password reset failed",
      });
    }
  }
);
export default router;