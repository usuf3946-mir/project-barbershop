import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { RootState, AppDispatch } from '../store/store'
import { deleteUser } from '../store/Redux'
import type { User } from '../store/Redux'
import Edit from '../components/Edit'
import Dialog from '../components/Dialog'

export default function Home() {
    const { data } = useSelector((state: RootState) => state.dataList)

    const dispatch = useDispatch<AppDispatch>()

    const [open, setOpen] = useState(false)
    const [editUser, setEditUser] = useState<User | null>(null)

    return (
        <div className="users-page">

            <div className="page-heading">
                <div>
                    <h1>Users Management</h1>
                    <p>Manage all your users in one place</p>
                </div>

                <button
                    className="add-btn"
                    onClick={() => setOpen(true)}
                >
                    + Add User
                </button>
            </div>

            <div className="users-info">
                <h3>All Users</h3>
                <span>{data.length} users</span>
            </div>

            <div className="users-list">
                {data.map((user) => (
                    <div className="user-card" key={user.id}>

                        <img
                            className="user-image"
                            src={user.img}
                            alt={user.name}
                        />

                        <div className="user-details">
                            <h2>{user.name}</h2>

                            <p>Age: {user.age}</p>

                            <span className={user.status ? 'active' : 'inactive'}>
                                {user.status ? 'Active' : 'Inactive'}
                            </span>
                        </div>

                        <div className="user-actions">
                            <button
                                className="edit-btn"
                                onClick={() => setEditUser(user)}
                            >
                                Edit
                            </button>

                            <button
                                className="delete-btn"
                                onClick={() => dispatch(deleteUser(user.id))}
                            >
                                Delete
                            </button>
                        </div>

                    </div>
                ))}
            </div>

            {data.length === 0 && (
                <div className="empty">
                    <h2>No users found</h2>
                    <p>Add your first user to get started.</p>
                </div>
            )}

            <Dialog open={open} setOpen={setOpen} />

            <Edit
                user={editUser}
                setOpen={setEditUser}
            />

        </div>
    )
}