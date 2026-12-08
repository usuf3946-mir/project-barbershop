import { Drawer } from '@mui/material'
import { useDispatch } from 'react-redux'
import type { AppDispatch } from '../store/store'
import { addUser } from '../store/Redux'

interface Props {
    open: boolean
    setOpen: (value: boolean) => void
}

export default function Dialog({ open, setOpen }: Props) {
    const dispatch = useDispatch<AppDispatch>()

    const addNewUser = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        const form = e.currentTarget

        const newUser = {
            id: Date.now(),
            name: (new FormData(form).get('name') as string).trim(),
            age: Number(new FormData(form).get('age')),
            img: (new FormData(form).get('img') as string).trim(),
            status: new FormData(form).get('status') === 'true'
        }

        if (!newUser.name || !newUser.age || !newUser.img) return

        dispatch(addUser(newUser))

        form.reset()
        setOpen(false)
    }

    return (
        <Drawer
            anchor="right"
            open={open}
            onClose={() => setOpen(false)}
        >
            <div className="drawer-content">

                <div className="drawer-heading">
                    <h2>Add New User</h2>

                    <button onClick={() => setOpen(false)}>
                        ✕
                    </button>
                </div>

                <form onSubmit={addNewUser} className="user-form">

                    <label>Name</label>
                    <input
                        type="text"
                        name="name"
                        placeholder="Enter name"
                        required
                    />

                    <label>Age</label>
                    <input
                        type="number"
                        name="age"
                        placeholder="Enter age"
                        min="1"
                        required
                    />

                    <label>Image URL</label>
                    <input
                        type="url"
                        name="img"
                        placeholder="Enter image URL"
                        required
                    />

                    <label>Status</label>
                    <select name="status">
                        <option value="true">Active</option>
                        <option value="false">Inactive</option>
                    </select>

                    <button type="submit" className="submit-btn">
                        Add User
                    </button>

                </form>
            </div>
        </Drawer>
    )
}