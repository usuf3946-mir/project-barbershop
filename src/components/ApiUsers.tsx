
import { useEffect } from "react";

import {
  useApiUsers,
  useProjectDialog,
} from "../store/projectStore";

const ApiUsers = () => {
  const users = useApiUsers((state) => state.users);
  const loading = useApiUsers((state) => state.loading);
  const error = useApiUsers((state) => state.error);
  const getUsers = useApiUsers((state) => state.getUsers);
  const deleteUser = useApiUsers((state) => state.deleteUser);

  const openAdd = useProjectDialog((state) => state.openAdd);
  const openEdit = useProjectDialog((state) => state.openEdit);

  useEffect(() => {
    getUsers();
  }, [getUsers]);

  return (
    <div className="api-page">
      <div className="page-heading">
        <div>
          <h1>MockAPI Users</h1>
          <p>Users from the server</p>
        </div>

        <button
          className="create-user"
          onClick={() => openAdd("api")}
        >
          + Add User
        </button>
      </div>

      {loading && <p className="status-message">Loading...</p>}

      {error && <p className="error-message">{error}</p>}

      <div className="user-list">
        {users.map((user) => (
          <div className="profile-card" key={user.id}>
            <img src={user.avatar} alt={user.name} />

            <div className="profile-content">
              <h2>{user.name}</h2>

              <div className="profile-actions">
                <button
                  className="change-user"
                  onClick={() => openEdit(user, "api")}
                >
                  Edit
                </button>

                <button
                  className="remove-user"
                  onClick={() => deleteUser(user.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {!loading && users.length === 0 && !error && (
        <p className="status-message">No users found</p>
      )}
    </div>
  );
};

export default ApiUsers;
 