import { useState } from "react";
import axios from "axios";

function TimesheetForm() {
  const [workDate, setWorkDate] =
    useState("");

  const [hours, setHours] =
    useState("");

  const [description, setDescription] =
    useState("");

  const handleSubmit = async () => {
    try {
      const userId =
        localStorage.getItem("userId");

      if (!workDate || !hours) {
        alert(
          "Date and Hours are required"
        );
        return;
      }

      const response = await axios.post(
        "http://localhost:5000/api/timesheets",
        {
          userId: Number(userId),
          workDate,
          hours: Number(hours),
          description,
        }
      );

      alert(response.data.message);

      setWorkDate("");
      setHours("");
      setDescription("");

    } catch (error: any) {
      alert(
        error.response?.data?.message ||
        "Failed to submit timesheet"
      );
    }
  };

  return (
    <div className="timesheet-container">
      <h2>Add Timesheet</h2>

      <div className="input-group">
        <label>Date</label>

        <input
          type="date"
          value={workDate}
          onChange={(e) =>
            setWorkDate(e.target.value)
          }
        />
      </div>

      <div className="input-group">
        <label>Hours</label>

        <input
          type="number"
          min="1"
          max="24"
          value={hours}
          onChange={(e) =>
            setHours(e.target.value)
          }
        />
      </div>

      <div className="input-group">
        <label>Description</label>

        <textarea
          rows={4}
          value={description}
          onChange={(e) =>
            setDescription(e.target.value)
          }
        />
      </div>

      <button
        className="login-btn"
        onClick={handleSubmit}
      >
        Submit Timesheet
      </button>
    </div>
  );
}

export default TimesheetForm;