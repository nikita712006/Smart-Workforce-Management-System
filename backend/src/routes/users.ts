import express from "express";
import pool from "../db";

const router = express.Router();

/* ===========================================================
   GET ALL USERS (Except SUPER_USER)
=========================================================== */
router.get("/", async (req, res) => {
  try {
    const [users]: any = await pool.query(`
      SELECT
        u.id,
        u.name,
        u.email,
        u.role,
        u.manager_id,
        m.name AS manager_name
      FROM users u
      LEFT JOIN users m
        ON u.manager_id = m.id
      WHERE u.role <> 'SUPER_USER'
      ORDER BY
        CASE
          WHEN u.role='MANAGER' THEN 1
          WHEN u.role='DEVELOPER' THEN 2
          ELSE 3
        END,
        u.name
    `);

    res.json(users);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to fetch users",
    });
  }
});

/* ===========================================================
   GET PENDING DEVELOPERS
=========================================================== */
router.get("/pending-developers", async (req, res) => {
  try {

    const [developers]: any = await pool.query(`
      SELECT
        id,
        name,
        email
      FROM users
      WHERE role='DEVELOPER'
      AND manager_id IS NULL
      ORDER BY name
    `);

    res.json(developers);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message: "Failed to fetch pending developers",
    });

  }
});

/* ===========================================================
   GET ASSIGNED DEVELOPERS
=========================================================== */
router.get("/assigned-developers", async (req, res) => {
  try {

    const [developers]: any = await pool.query(`
      SELECT
        d.id,
        d.name,
        d.email,
        m.name AS manager_name
      FROM users d
      JOIN users m
        ON d.manager_id = m.id
      WHERE d.role='DEVELOPER'
      ORDER BY d.name
    `);

    res.json(developers);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message: "Failed to fetch assigned developers",
    });

  }
});

/* ===========================================================
   GET ALL MANAGERS
=========================================================== */
router.get("/managers", async (req, res) => {
  try {

    const [managers]: any = await pool.query(`
      SELECT
        id,
        name,
        email
      FROM users
      WHERE role='MANAGER'
      ORDER BY name
    `);

    res.json(managers);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message: "Failed to fetch managers",
    });

  }
});

/* ===========================================================
   ASSIGN MANAGER
=========================================================== */
router.put("/assign-manager", async (req, res) => {
  try {

    const { developerId, managerId } = req.body;

    if (!developerId || !managerId) {
      return res.status(400).json({
        message: "Developer and Manager are required",
      });
    }

    const [developer]: any = await pool.query(
      `
      SELECT id
      FROM users
      WHERE id=? AND role='DEVELOPER'
      `,
      [developerId]
    );

    if (developer.length === 0) {
      return res.status(404).json({
        message: "Developer not found",
      });
    }

    const [manager]: any = await pool.query(
      `
      SELECT id
      FROM users
      WHERE id=? AND role='MANAGER'
      `,
      [managerId]
    );

    if (manager.length === 0) {
      return res.status(404).json({
        message: "Manager not found",
      });
    }

    await pool.query(
      `
      UPDATE users
      SET manager_id=?
      WHERE id=?
      `,
      [managerId, developerId]
    );

    res.json({
      message: "Manager assigned successfully",
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message: "Assignment failed",
    });

  }
});

export default router;