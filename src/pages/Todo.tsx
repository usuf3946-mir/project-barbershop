
import { useState } from 'react'
import { useAtom } from 'jotai'

import { useNavigate } from 'react-router-dom'

import {
    getDataAtom,
    getUserAtom,
    addDataAtom,
    editDataAtom,
    deleteDataAtom,
    toggleTodoStatusAtom
} from '../atom'

const Todo = () => {
    const [data, refreshData] = useAtom(getDataAtom)
    const [user] = useAtom(getUserAtom)

    const [, adddata] = useAtom(addDataAtom)
    const [, editdata] = useAtom(editDataAtom)
    const [, deletedata] = useAtom(deleteDataAtom)
    const [, toggleStatus] = useAtom(toggleTodoStatusAtom)

    const navigate = useNavigate()

    const [openAddModal, setOpenAddModal] = useState(false)
    const [openEditModal, setOpenEditModal] = useState(false)

    const [idx, setIdx] = useState(0)

    const [nameinp, setnameinp] = useState('')
    const [descriptioninp, setdescriptioninp] = useState('')
    const [selectedUserId, setSelectedUserId] = useState('')

    const handleAdd = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        const form = e.currentTarget
        const formdata = new FormData()

        formdata.append('Name', form.name.value)
        formdata.append('Description', form.description.value)
        formdata.append('UserId', form.userid.value)
        formdata.append('Images', form.image.files[0])

        await adddata(formdata)
        refreshData()

        setOpenAddModal(false)
        form.reset()
    }

    const handleEdit = (todo: any) => {
        setnameinp(todo.name)
        setdescriptioninp(todo.description)
        setSelectedUserId(String(todo.userId))
        setIdx(todo.id)
        setOpenEditModal(true)
    }

    const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        const form = e.currentTarget

        const newTodo = {
            id: idx,
            name: form.name.value,
            description: form.description.value,
            userId: Number(selectedUserId)
        }

        await editdata(newTodo)
        refreshData()

        setOpenEditModal(false)
    }

    const handleStatus = async (id: number) => {
        await toggleStatus(id)
        refreshData()
    }

    const handleDelete = async (id: number) => {
        await deletedata(id)
        refreshData()
    }

    return (
        <div className="min-h-screen bg-gray-100 p-4 md:p-8">
            <div className="mx-auto max-w-6xl">

                <div className="mb-6 flex justify-between">
                    <h1 className="text-3xl font-bold">
                        Todo CRUD
                    </h1>

                    <button
                        onClick={() => setOpenAddModal(true)}
                        className="rounded-lg bg-green-600 px-5 py-3 text-white"
                    >
                        + Add Todo
                    </button>
                </div>

                <div className="w-full overflow-x-auto rounded-xl shadow-md">
                    <table className="w-full border-collapse bg-white text-left">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="p-4">Name</th>
                                <th className="p-4">Description</th>
                                <th className="p-4">Status</th>
                                <th className="p-4">Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {data?.data?.map((el: any) => (
                                <tr key={el.id} className="border-t">

                                    <td className="p-4 font-semibold">
                                        {el.name}
                                    </td>

                                    <td className="p-4 text-sm">
                                        {el.description}
                                    </td>

                                    <td className="p-4">
                                        <div className="flex items-center gap-2">
                                            <input
                                                type="checkbox"
                                                checked={el.isCompleted}
                                                onChange={() => handleStatus(el.id)}
                                                className="h-5 w-5 cursor-pointer"
                                            />

                                            <span className={
                                                el.isCompleted
                                                    ? 'font-semibold text-green-600'
                                                    : 'font-semibold text-red-600'
                                            }>
                                                {el.isCompleted ? 'Completed' : 'Not Completed'}
                                            </span>
                                        </div>
                                    </td>

                                    <td className="p-4">
                                        <div className="flex gap-2">

                                            <button
                                                onClick={() => handleEdit(el)}
                                                className="rounded-lg bg-green-600 px-3 py-2 text-white"
                                            >
                                                Edit
                                            </button>

                                            <button
                                                onClick={() => navigate(`/todo/${el.id}`)}
                                                className="rounded-lg bg-blue-600 px-3 py-2 text-white"
                                            >
                                                Info
                                            </button>

                                            <button
                                                onClick={() => handleDelete(el.id)}
                                                className="rounded-lg bg-red-600 px-3 py-2 text-white"
                                            >
                                                Delete
                                            </button>

                                        </div>
                                    </td>

                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {openAddModal && (
                    <div className="fixed inset-0 flex items-center justify-center bg-black/50 p-4">
                        <form
                            onSubmit={handleAdd}
                            className="grid w-full max-w-md gap-4 rounded-xl bg-white p-6"
                        >
                            <h2 className="text-xl font-bold">
                                Add Todo
                            </h2>

                            <input
                                name="name"
                                placeholder="Name"
                                required
                                className="rounded-lg border p-3"
                            />

                            <input
                                name="description"
                                placeholder="Description"
                                required
                                className="rounded-lg border p-3"
                            />

                            <select
                                name="userid"
                                required
                                className="rounded-lg border p-3"
                            >
                                <option value="">Select User</option>

                                {user?.data?.map((el: any) => (
                                    <option key={el.id} value={el.id}>
                                        {el.name}
                                    </option>
                                ))}
                            </select>

                            <input
                                name="image"
                                type="file"
                                accept="image/*"
                                required
                                className="rounded-lg border p-3"
                            />

                            <div className="flex gap-3">
                                <button
                                    type="submit"
                                    className="flex-1 rounded-lg bg-green-600 py-3 text-white"
                                >
                                    Add
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setOpenAddModal(false)}
                                    className="flex-1 rounded-lg bg-gray-200 py-3"
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                {openEditModal && (
                    <div className="fixed inset-0 flex items-center justify-center bg-black/50 p-4">
                        <form
                            onSubmit={handleSave}
                            className="grid w-full max-w-md gap-4 rounded-xl bg-white p-6"
                        >
                            <h2 className="text-xl font-bold">
                                Edit Todo
                            </h2>

                            <input
                                name="name"
                                defaultValue={nameinp}
                                placeholder="Name"
                                required
                                className="rounded-lg border p-3"
                                key={idx + 'name'}
                            />

                            <input
                                name="description"
                                defaultValue={descriptioninp}
                                placeholder="Description"
                                required
                                className="rounded-lg border p-3"
                                key={idx + 'description'}
                            />

                            <select
                                name="userid"
                                value={selectedUserId}
                                onChange={(e) => setSelectedUserId(e.target.value)}
                                className="rounded-lg border p-3"
                            >
                                {user?.data?.map((el: any) => (
                                    <option key={el.id} value={String(el.id)}>
                                        {el.name}
                                    </option>
                                ))}
                            </select>

                            <div className="flex gap-3">
                                <button
                                    type="submit"
                                    className="flex-1 rounded-lg bg-green-600 py-3 text-white"
                                >
                                    Save
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setOpenEditModal(false)}
                                    className="flex-1 rounded-lg bg-gray-200 py-3"
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                )}

            </div>
        </div>
    )
}

export default Todo
