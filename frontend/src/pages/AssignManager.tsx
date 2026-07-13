import { useEffect, useState } from "react";
import axios from "axios";

interface PendingDeveloper {
  id: number;
  name: string;
  email: string;
}

interface AssignedDeveloper {
  id: number;
  name: string;
  email: string;
  manager_name: string;
}

interface Manager {
  id: number;
  name: string;
  email: string;
}

function AssignManager() {
  const [pendingDevelopers, setPendingDevelopers] = useState<PendingDeveloper[]>([]);
  const [assignedDevelopers, setAssignedDevelopers] = useState<AssignedDeveloper[]>([]);
  const [managers, setManagers] = useState<Manager[]>([]);
  const [selectedManagers, setSelectedManagers] = useState<{
    [key: number]: number;
  }>({});

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const pendingRes = await axios.get(
        "http://localhost:5000/api/users/pending-developers"
      );

      const assignedRes = await axios.get(
        "http://localhost:5000/api/users/assigned-developers"
      );

      const managerRes = await axios.get(
        "http://localhost:5000/api/users/managers"
      );

      setPendingDevelopers(pendingRes.data);
      setAssignedDevelopers(assignedRes.data);
      setManagers(managerRes.data);

    } catch (error) {
      console.error(error);
    }
  };

  const assignManager = async (developerId: number) => {
    const managerId = selectedManagers[developerId];

    if (!managerId) {
      alert("Please select a manager.");
      return;
    }

    try {
      const response = await axios.put(
        "http://localhost:5000/api/users/assign-manager",
        {
          developerId,
          managerId,
        }
      );

      alert(response.data.message);

      setSelectedManagers({});

      loadData();

    } catch (error: any) {
      alert(
        error.response?.data?.message ||
        "Assignment failed"
      );
    }
  };

  return (
    <div className="feature-card">

      <h2>Assign Managers</h2>

      <h3 style={{ marginTop: "20px" }}>
        Pending Developers
      </h3>

      <table>
        <thead>
          <tr>
            <th>S.No</th>
            <th>Developer</th>
            <th>Email</th>
            <th>Assign Manager</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {pendingDevelopers.length === 0 ? (
            <tr>
              <td
                colSpan={5}
                style={{ textAlign: "center" }}
              >
                No pending developers found.
              </td>
            </tr>
          ) : (
            pendingDevelopers.map((developer, index) => (
              <tr key={developer.id}>

                <td>{index + 1}</td>

                <td>{developer.name}</td>

                <td>{developer.email}</td>

                <td>

                  <select
                    value={
                      selectedManagers[
                        developer.id
                      ] || ""
                    }
                    onChange={(e) =>
                      setSelectedManagers({
                        ...selectedManagers,
                        [developer.id]:
                          Number(
                            e.target.value
                          ),
                      })
                    }
                  >

                    <option value="">
                      Select Manager
                    </option>

                    {managers.map((manager) => (
                      <option
                        key={manager.id}
                        value={manager.id}
                      >
                        {manager.name}
                      </option>
                    ))}

                  </select>

                </td>

                <td>

                  <button
                    className="login-btn"
                    onClick={() =>
                      assignManager(
                        developer.id
                      )
                    }
                  >
                    Assign
                  </button>

                </td>

              </tr>
            ))
          )}

        </tbody>

      </table>

      <h3
        style={{
          marginTop: "40px",
        }}
      >
        Assigned Developers
      </h3>

      <table>

        <thead>

          <tr>

            <th>S.No</th>

            <th>Developer</th>

            <th>Email</th>

            <th>Manager</th>

          </tr>

        </thead>

        <tbody>

          {assignedDevelopers.length === 0 ? (
            <tr>
              <td
                colSpan={4}
                style={{
                  textAlign: "center",
                }}
              >
                No assigned developers.
              </td>
            </tr>
          ) : (
            assignedDevelopers.map(
              (developer, index) => (
                <tr key={developer.id}>

                  <td>{index + 1}</td>

                  <td>{developer.name}</td>

                  <td>{developer.email}</td>

                  <td>
                    {developer.manager_name}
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

export default AssignManager;