
import { useLocalUsers, useProjectDialog } from "../store/projectStore";

const Home = () => {
  const users = useLocalUsers((state) => state.users);
  const deleteUser = useLocalUsers((state) => state.deleteUser);

  const openAdd = useProjectDialog((state) => state.openAdd);
  const openEdit = useProjectDialog((state) => state.openEdit);

  return (
    <div className="local-page">
      <div className="page-heading">
        <div>
          <h1>My Users</h1>
          <p>Manage your local users</p>
        </div>

        <button
          className="create-user"
          onClick={() => openAdd("local")}
        >
          + Add User
        </button>
      </div>

      <div className="user-list">
        {users.map((user) => (
          <div className="profile-card" key={user.id}>
            <img src={user.foto} alt={user.name} />

            <div className="profile-content">
              <h2>{user.name}</h2>

              <div className="profile-actions">
                <button
                  className="change-user"
                  onClick={() => openEdit(user, "local")}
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
    </div>
  );
};

export default Home;
