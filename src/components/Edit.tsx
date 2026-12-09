import { Drawer } from '@mui/material'
import { useDispatch } from 'react-redux'
import type { AppDispatch } from '../store/store'
import { editUser } from '../store/Redux'
import type { User } from '../store/Redux'

interface Props {
    user: User | null
    setOpen: (value: User | null) => void
}

export default function Edit({ user, setOpen }: Props) {
    const dispatch = useDispatch<AppDispatch>()

    const updateUser = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        
        if (!user) return

        const form = e.currentTarget
        const formData = new FormData(form)

        const updatedUser: User = {
            id: user.id,
            name: (formData.get('name') as string).trim(),
            age: Number(formData.get('age')),
            img: (formData.get('img') as string).trim(),
            status: formData.get('status') === 'true'
        }

        if (!updatedUser.name || !updatedUser.age || !updatedUser.img) return

        dispatch(editUser(updatedUser))

        setOpen(null)
    }

    return (
        <Drawer
            anchor="right"
            open={Boolean(user)}
            onClose={() => setOpen(null)}       
        >
            {user && (
                <div className="drawer-content">

                    <div className="drawer-heading">
                        <h2>Edit User</h2>

                        <button onClick={() => setOpen(null)}>
                            ✕
                        </button>
                    </div>

                    <form
                        key={user.id}
                        onSubmit={updateUser}
                        className="user-form"
                    >

                        <label>Name</label>
                        <input
                            type="text"
                            name="name"
                            defaultValue={user.name}
                            required
                        />

                        <label>Age</label>
                        <input
                            type="number"
                            name="age"
                            defaultValue={user.age}
                            min="1"
                            required
                        />

                        <label>Image URL</label>
                        <input
                            type="url"
                            name="img"
                            defaultValue={user.img}
                            required
                        />

                        <label>Status</label>
                        <select
                            name="status"
                            defaultValue={String(user.status)}
                        >
                            <option value="true">Active</option>
                            <option value="false">Inactive</option>
                        </select>

                        <button type="submit" className="submit-btn">
                            Save Changes
                        </button>

                    </form>
                </div>
            )}
        </Drawer>
    )
}