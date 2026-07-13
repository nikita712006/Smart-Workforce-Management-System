import express from "express";
import pool from "../db";

const router = express.Router();


router.post("/", async (req, res) => {
  try {
    const {
      userId,
      workDate,
      hours,
      description,
    } = req.body;

    if (!userId || !workDate || !hours) {
      return res.status(400).json({
        message: "Required fields missing",
      });
    }

    if (hours <= 0 || hours > 24) {
      return res.status(400).json({
        message:
          "Hours must be between 1 and 24",
      });
    }

    const [existing]: any =
      await pool.query(
        `
        SELECT *
        FROM timesheets
        WHERE user_id = ?
        AND work_date = ?
        `,
        [userId, workDate]
      );

    if (existing.length > 0) {
      return res.status(400).json({
        message:
          "Timesheet already exists for this date",
      });
    }

    await pool.query(
      `
      INSERT INTO timesheets
      (
        user_id,
        work_date,
        hours,
        task_description
      )
      VALUES (?, ?, ?, ?)
      `,
      [
        userId,
        workDate,
        hours,
        description,
      ]
    );

    res.status(201).json({
      message:
        "Timesheet submitted successfully",
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message:
        "Failed to submit timesheet",
    });
  }
});



router.get("/user/:userId", async (req, res) => {
  try {

    const { userId } = req.params;

    const [rows]: any =
      await pool.query(
        `
        SELECT *
        FROM timesheets
        WHERE user_id = ?
        ORDER BY work_date DESC
        `,
        [userId]
      );

    res.json(rows);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message:
        "Failed to fetch timesheets",
    });

  }
});

router.put("/:id/approve", async (req, res) => {

  try {

    const { id } = req.params;
    const { managerId } = req.body;

    await pool.query(
      `
      UPDATE timesheets
      SET
        status='APPROVED',
        approved_by=?,
        approved_on=NOW()
      WHERE id=?
      `,
      [managerId, id]
    );

    res.json({
      message:
        "Timesheet approved",
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message:
        "Approval failed",
    });

  }

});
router.put(
  "/approve-all",
  async (req, res) => {
    try {

      const {
        managerId,
        timesheetIds,
      } = req.body;

      if (
        !timesheetIds ||
        timesheetIds.length === 0
      ) {
        return res.status(400).json({
          message:
            "No timesheets selected",
        });
      }

      await pool.query(
        `
        UPDATE timesheets
        SET
          status='APPROVED',
          approved_by=?,
          approved_on=NOW()
        WHERE id IN (?)
        `,
        [
          managerId,
          timesheetIds,
        ]
      );

      res.json({
        message:
          "Selected timesheets approved",
      });

    } catch (error) {

      console.error(error);

      res.status(500).json({
        message:
          "Bulk approval failed",
      });

    }
  }
);
router.put(
  "/reject-all",
  async (req, res) => {
    try {

      const {
        managerId,
        timesheetIds,
        reason,
      } = req.body;

      if (
        !timesheetIds ||
        timesheetIds.length === 0
      ) {
        return res.status(400).json({
          message:
            "No timesheets selected",
        });
      }

      await pool.query(
        `
        UPDATE timesheets
        SET
          status='REJECTED',
          approved_by=?,
          approved_on=NOW(),
          rejection_reason=?
        WHERE id IN (?)
        `,
        [
          managerId,
          reason,
          timesheetIds,
        ]
      );

      res.json({
        message:
          "Selected timesheets rejected",
      });

    } catch (error) {

      console.error(error);

      res.status(500).json({
        message:
          "Bulk rejection failed",
      });

    }
  }
);

router.put("/:id/reject", async (req, res) => {

  try {

    const { id } = req.params;

    const {
      managerId,
      reason,
    } = req.body;

    await pool.query(
      `
      UPDATE timesheets
      SET
        status='REJECTED',
        approved_by=?,
        approved_on=NOW(),
        rejection_reason=?
      WHERE id=?
      `,
      [
        managerId,
        reason,
        id,
      ]
    );

    res.json({
      message:
        "Timesheet rejected",
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message:
        "Reject failed",
    });

  }

});


router.get(
  "/manager/:managerId",
  async (req, res) => {

    try {

      const { managerId } =
        req.params;

      const page =
        Number(req.query.page) || 1;

      const limit =
        Number(req.query.limit) || 10;

      const offset =
        (page - 1) * limit;
      const sortBy =
        String(req.query.sortBy || "work_date");

      const sortOrder =
        String(req.query.sortOrder || "DESC");

      const allowedColumns = [
  "id",
  "name",
  "work_date",
  "hours",
  "status",
];

const column =
  allowedColumns.includes(sortBy)
    ? sortBy
    : "work_date";

const order =
  sortOrder === "ASC"
    ? "ASC"
    : "DESC";
      const [count]: any =
        await pool.query(
          `
          SELECT
            COUNT(*) AS total
          FROM timesheets t
          JOIN users u
            ON t.user_id = u.id
          WHERE u.manager_id = ?
          `,
          [managerId]
        );

      const totalRecords =
        count[0].total;

      const totalPages =
        Math.ceil(
          totalRecords / limit
        );


      const [rows]: any =
        await pool.query(
          `
          SELECT
            t.*,
            u.name
          FROM timesheets t
          JOIN users u
            ON t.user_id = u.id
          WHERE u.manager_id = ?
          ORDER BY ${column === "name" ? "u.name" : `t.${column}`} ${order}
          LIMIT ?
          OFFSET ?
          `,
          [
            managerId,
            limit,
            offset,
          ]
        );

      res.json({

        timesheets: rows,

        page,

        limit,

        totalRecords,

        totalPages,

      });

    } catch (error) {

      console.error(error);

      res.status(500).json({
        message:
          "Failed to fetch manager timesheets",
      });

    }

  }
);

export default router;