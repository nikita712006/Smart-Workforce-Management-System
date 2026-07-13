import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
interface Timesheet {
  id: number;
  work_date: string;
  hours: number;
  task_description: string;
  status: string;
}

function TimesheetManagement() {
  const [showForm, setShowForm] =
    useState(false);

  const [timesheets, setTimesheets] =
    useState<Timesheet[]>([]);

  const [workDate, setWorkDate] =
    useState("");

  const [hours, setHours] =
    useState("");

  const [description, setDescription] =
    useState("");

  const userId =
    localStorage.getItem("userId");

  const fetchTimesheets = async () => {
    try {
      const response = await axios.get(
        `http://localhost:5000/api/timesheets/user/${userId}`
      );

      setTimesheets(response.data);

    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchTimesheets();
  }, []);

  const handleSubmit = async () => {
    try {
      if (!workDate) {
        toast.error("Please select a date");
        return;
      }

      if (!hours) {
        toast.error("Please enter hours");
        return;
      }

      console.log({
        userId,
        workDate,
        hours,
        description,
      });

      const response = await axios.post(
        "http://localhost:5000/api/timesheets",
        {
          userId: Number(userId),
          workDate,
          hours: Number(hours),
          description,
        }
      );

      toast.success(response.data.message);

      setWorkDate("");
      setHours("");
      setDescription("");

      setShowForm(false);

      fetchTimesheets();

    } catch (error: any) {
      console.error(error);

      toast.error(
        error.response?.data?.message ||
          "Failed to submit timesheet"
      );
    }
  };

  return (
    <div
      style={{
        padding: "30px",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "20px",
        }}
      >
        Timesheet Management
      </h1>

      <button
        className="login-btn"
        onClick={() =>
          setShowForm(!showForm)
        }
      >
        {showForm
          ? "Close"
          : "+ Add Timesheet"}
      </button>

      {showForm && (
        <div
          style={{
            marginTop: "20px",
            marginBottom: "30px",
          }}
        >
          <div className="input-group">
            <label>Date</label>

            <input
              type="date"
              value={workDate}
              onChange={(e) =>
                setWorkDate(
                  e.target.value
                )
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
                setHours(
                  e.target.value
                )
              }
            />
          </div>

          <div className="input-group">
            <label>Description</label>

            <textarea
              rows={4}
              value={description}
              onChange={(e) =>
                setDescription(
                  e.target.value
                )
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
      )}

      <h2
        style={{
          marginBottom: "15px",
        }}
      >
        My Timesheets
      </h2>

      <table
        className="users-table"
        width="100%"
      >
        <thead>
          <tr>
            <th>ID</th>
            <th>Date</th>
            <th>Hours</th>
            <th>Description</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {timesheets.length === 0 ? (
            <tr>
              <td
                colSpan={5}
                style={{
                  textAlign: "center",
                  padding: "20px",
                }}
              >
                No Timesheets Found
              </td>
            </tr>
          ) : (
            timesheets.map(
              (timesheet) => (
                <tr
                  key={timesheet.id}
                >
                  <td>
                    {timesheet.id}
                  </td>

                  <td>
                    {
                      new Date(timesheet.work_date).toLocaleDateString("en-GB")
                    }
                  </td>

                  <td>
                    {timesheet.hours}
                  </td>

                  <td>
                    {
                      timesheet.task_description
                    }
                  </td>

                  <td>
                    <span
                      className={`status ${timesheet.status.toLowerCase()}`}
                    >
                      {timesheet.status}
                    </span>
                  </td>
                </tr>
              )
            )
          )}
        </tbody>
      </table>
    </div>
  );
}

export default TimesheetManagement;