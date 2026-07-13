import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

interface Timesheet {
  id: number;
  name: string;
  work_date: string;
  hours: number;
  task_description: string;
  status: string;
}

function ManagerTimesheets() {

  const [timesheets, setTimesheets] =
    useState<Timesheet[]>([]);

  const [selectedIds, setSelectedIds] =
    useState<number[]>([]);
  const [showRejectModal, setShowRejectModal] =
  useState(false);

const [rejectReason, setRejectReason] =
  useState("");

const [selectedRejectId, setSelectedRejectId] =
  useState<number | null>(null);

const [bulkReject, setBulkReject] =
  useState(false);
  const [page, setPage] =
    useState(1);

  const [limit] =
    useState(5);

  const [totalPages, setTotalPages] =
    useState(1);
  const [sortBy, setSortBy] = useState("work_date");

  const [sortOrder, setSortOrder] =
  useState<"ASC" | "DESC">("DESC");
  const managerId =
    localStorage.getItem("userId");



  const fetchTimesheets = async () => {
  
    try {

      const response = await axios.get(
  `http://localhost:5000/api/timesheets/manager/${managerId}?page=${page}&limit=${limit}&sortBy=${sortBy}&sortOrder=${sortOrder}`
);

      setTimesheets(
        response.data.timesheets
      );

      setTotalPages(Number(response.data.totalPages));

      setSelectedIds([]);

    } catch (error) {

      console.error(error);

      toast.error(
        "Failed to load timesheets"
      );

    }

  };

  useEffect(() => {
  fetchTimesheets();
}, [page, sortBy, sortOrder]);

  
  const handleSelectAll = (
    checked: boolean
  ) => {

    if (checked) {

      const pendingIds =
        timesheets
          .filter(
            (t) =>
              t.status ===
              "PENDING"
          )
          .map(
            (t) => t.id
          );

      setSelectedIds(
        pendingIds
      );

    } else {

      setSelectedIds([]);

    }

  };

  /*
  --------------------------
  Select Single
  --------------------------
  */

  const handleSelect = (
    id: number
  ) => {

    if (
      selectedIds.includes(id)
    ) {

      setSelectedIds(

        selectedIds.filter(
          (x) => x !== id
        )

      );

    } else {

      setSelectedIds([

        ...selectedIds,

        id,

      ]);

    }

  };

  /*
  --------------------------
  Approve Single
  --------------------------
  */

  const approveTimesheet = async (
    id: number
  ) => {

    try {

      await axios.put(

        `http://localhost:5000/api/timesheets/${id}/approve`,

        {
          managerId,
        }

      );

      toast.success(
        "Timesheet approved"
      );

      fetchTimesheets();

    } catch (error: any) {

      console.error(error);

      toast.error(

        error.response?.data?.message ||

        "Approval failed"

      );

    }

  };

 
  const rejectTimesheet = (
  id: number
) => {

  setSelectedRejectId(id);

  setRejectReason("");

  setBulkReject(false);

  setShowRejectModal(true);

};

  

  const approveSelected = async () => {

    try {

      if (
        selectedIds.length === 0
      ) {

        toast.error(
          "Please select at least one timesheet"
        );

        return;

      }

      if (
        !window.confirm(
          `Approve ${selectedIds.length} selected timesheets?`
        )
      ) {
        return;
      }

      await axios.put(

        "http://localhost:5000/api/timesheets/approve-all",

        {

          managerId,

          timesheetIds:
            selectedIds,

        }

      );

      toast.success(
        "Selected timesheets approved"
      );

      setSelectedIds([]);

      fetchTimesheets();

    } catch (error: any) {

      console.error(error);

      toast.error(

        error.response?.data?.message ||

        "Bulk approval failed"

      );

    }

  };

  const submitReject = async () => {

  try {

    if (!rejectReason.trim()) {

      toast.error(
        "Please enter rejection reason"
      );

      return;

    }

    if (bulkReject) {

      await axios.put(
        "http://localhost:5000/api/timesheets/reject-all",
        {
          managerId,
          timesheetIds: selectedIds,
          reason: rejectReason,
        }
      );

      toast.success(
        "Selected timesheets rejected"
      );

      setSelectedIds([]);

    }

    else {

      await axios.put(
        `http://localhost:5000/api/timesheets/${selectedRejectId}/reject`,
        {
          managerId,
          reason: rejectReason,
        }
      );

      toast.success(
        "Timesheet rejected"
      );

    }

    setShowRejectModal(false);

    setRejectReason("");

    fetchTimesheets();

  }

  catch (error: any) {

    console.error(error);

    toast.error(
      error.response?.data?.message ||
      "Reject Failed"
    );

  }

};

  const rejectSelected = () => {

  if (selectedIds.length === 0) {
    toast.error("Please select at least one timesheet");
    return;
  }

  setRejectReason("");

  setBulkReject(true);

  setSelectedRejectId(null);

  setShowRejectModal(true);

};
  const handleSort = (column: string) => {

  if (sortBy === column) {

    setSortOrder(
      sortOrder === "ASC"
        ? "DESC"
        : "ASC"
    );

  } else {

    setSortBy(column);

    setSortOrder("ASC");

  }

};
console.log({
  page,
  totalPages,
});
    return (
    <div className="dashboard">

      <h1
        style={{
          marginBottom: "20px",
        }}
      >
        Review Timesheets
      </h1>

      {/* Bulk Action Bar */}

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >

        <div>

          <button
            className="approve-btn"
            onClick={approveSelected}
            disabled={
              selectedIds.length === 0
            }
          >
             Approve Selected (
            {selectedIds.length}
            )
          </button>

          <button
            className="reject-btn"
            onClick={rejectSelected}
            disabled={
              selectedIds.length === 0
            }
            style={{
              marginLeft: "10px",
            }}
          >
            Reject Selected (
            {selectedIds.length}
            )
          </button>

        </div>

        <div
          style={{
            fontWeight: "bold",
            fontSize: "16px",
          }}
        >
          Selected:
          {" "}
          {selectedIds.length}
        </div>

      </div>

      {/* Timesheet Table */}

      <table className="users-table">

        <thead>

          <tr>

  <th>
    <input
      type="checkbox"
      checked={
        selectedIds.length > 0 &&
        selectedIds.length ===
          timesheets.filter(
            (t) => t.status === "PENDING"
          ).length
      }
      onChange={(e) =>
        handleSelectAll(e.target.checked)
      }
    />
  </th>

  <th
    onClick={() => handleSort("id")}
    style={{ cursor: "pointer" }}
  >
    ID {sortBy === "id" &&
      (sortOrder === "ASC" ? "▲" : "▼")}
  </th>

  <th
    onClick={() => handleSort("name")}
    style={{ cursor: "pointer" }}
  >
    Developer {sortBy === "name" &&
      (sortOrder === "ASC" ? "▲" : "▼")}
  </th>

  <th
    onClick={() => handleSort("work_date")}
    style={{ cursor: "pointer" }}
  >
    Date {sortBy === "work_date" &&
      (sortOrder === "ASC" ? "▲" : "▼")}
  </th>

  <th
    onClick={() => handleSort("hours")}
    style={{ cursor: "pointer" }}
  >
    Hours {sortBy === "hours" &&
      (sortOrder === "ASC" ? "▲" : "▼")}
  </th>

  <th>Description</th>

  <th
    onClick={() => handleSort("status")}
    style={{ cursor: "pointer" }}
  >
    Status {sortBy === "status" &&
      (sortOrder === "ASC" ? "▲" : "▼")}
  </th>

  <th>Actions</th>

</tr>

        </thead>

        <tbody>

          {timesheets.length === 0 ? (

            <tr>

              <td
                colSpan={8}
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

                    {timesheet.status ===
                      "PENDING" && (

                      <input
                        type="checkbox"
                        checked={selectedIds.includes(
                          timesheet.id
                        )}
                        onChange={() =>
                          handleSelect(
                            timesheet.id
                          )
                        }
                      />

                    )}

                  </td>

                  <td>
                    {timesheet.id}
                  </td>

                  <td>
                    {timesheet.name}
                  </td>

                  <td>

                    {new Date(
                      timesheet.work_date
                    ).toLocaleDateString(
                      "en-GB"
                    )}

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
                      {
                        timesheet.status
                      }
                    </span>

                  </td>

                  <td>

                    {timesheet.status ===
                      "PENDING" && (

                      <>

                        <button
                          className="approve-btn"
                          onClick={() =>
                            approveTimesheet(
                              timesheet.id
                            )
                          }
                        >
                          Approve
                        </button>

                        <button
                          className="reject-btn"
                          onClick={() =>
                            rejectTimesheet(
                              timesheet.id
                            )
                          }
                          style={{
                            marginLeft: "8px",
                          }}
                        >
                          Reject
                        </button>

                      </>

                    )}

                  </td>

                </tr>

              )
            )

          )}

        </tbody>

      </table>

     

            <div className="pagination">

        <button
  className="secondary-btn"
  disabled={page <= 1 || totalPages <= 1}
  onClick={() => {
  if (page > 1) {
    setPage(page - 1);
  }
}}
>
  ← Previous
</button>

<div className="page-info">
  Page <strong>{page}</strong> of{" "}
  <strong>{Math.max(totalPages, 1)}</strong>
</div>

<button
  className="secondary-btn"
  disabled={page >= totalPages || totalPages <= 1}
  onClick={() => {
  if (page < totalPages) {
    setPage(page + 1);
  }
}}
>
  Next →
</button>

      </div>

      {/* Reject Modal */}

      {showRejectModal && (

        <div className="modal-overlay">

          <div className="modal">

            <h2>Reject Timesheet</h2>

            <textarea
              rows={5}
              placeholder="Enter rejection reason..."
              value={rejectReason}
              onChange={(e) =>
                setRejectReason(
                  e.target.value
                )
              }
            />

            <div className="modal-buttons">

              <button
                className="secondary-btn"
                onClick={() => {
                  setShowRejectModal(false);
                  setRejectReason("");
                }}
              >
                Cancel
              </button>

              <button
                className="reject-btn"
                onClick={submitReject}
              >
                Reject
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default ManagerTimesheets;

