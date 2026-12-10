
import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'

interface Todo {
    id: number
    name: string
    description: string
    isCompleted: boolean
    userId: number
    images: {
        id: number
        url: string
    }[]
    priority?: string
    dueDate?: string
    owner?: {
        id: number
        name: string
    }
}

interface User {
    id: number
    name: string
}

const api = 'https://to-dos-api.softclub.tj/api/todos'
const api2 = 'https://to-dos-api.softclub.tj/api/users'

export default function Todo() {
    const [todos, setTodos] = useState<Todo[]>([])
    const [users, setUsers] = useState<User[]>([])

    const [openAdd, setOpenAdd] = useState(false)
    const [openEdit, setOpenEdit] = useState(false)

    const [editId, setEditId] = useState(0)
    const [name, setName] = useState('')
    const [description, setDescription] = useState('')
    const [userId, setUserId] = useState('')

    const navigate = useNavigate()

    async function getData() {
        try {
            const res = await axios.get(api)
            setTodos(res.data.data)
        } catch (error) {
            console.log(error)
        }
    }

    async function getUsers() {
        try {
            const res = await axios.get(api2)
            setUsers(res.data.data)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        getData()
        getUsers()
    }, [])

    async function handleAdd(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()

        const form = e.currentTarget
        const formData = new FormData()

        formData.append('Name', name)
        formData.append('Description', description)
        formData.append('UserId', userId)

        const image = form.querySelector<HTMLInputElement>('input[type="file"]')

        if (image?.files?.[0]) {
            formData.append('Images', image.files[0])
        }

        try {
            await axios.post(api, formData)
            getData()
            setOpenAdd(false)
            setName('')
            setDescription('')
            setUserId('')
        } catch (error) {
            console.log(error)
        }
    }

    function handleEdit(todo: Todo) {
        setName(todo.name)
        setDescription(todo.description)
        setUserId(String(todo.userId))
        setEditId(todo.id)
        setOpenEdit(true)
    }

    async function handleSave(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()

        const newTodo = {
            id: editId,
            name,
            description,
            userId: Number(userId)
        }

        try {
            await axios.put(api + '/' + editId, newTodo)
            getData()
            setOpenEdit(false)
        } catch (error) {
            console.log(error)
        }
    }

    async function handleDelete(id: number) {
        try {
            await axios.delete(api + '/' + id)
            getData()
        } catch (error) {
            console.log(error)
        }
    }

    async function handleStatus(id: number) {
        try {
            await axios.patch(api + '/' + id + '/status')
            getData()
        } catch (error) {
            console.log(error)
        }
    }

    async function handleAddImage(e: React.FormEvent<HTMLFormElement>, id: number) {
        e.preventDefault()

        const form = e.currentTarget
        const formData = new FormData()
        const image = form.querySelector<HTMLInputElement>('input[type="file"]')

        if (image?.files?.[0]) {
            formData.append('Images', image.files[0])
        } else {
            return
        }

        try {
            await axios.post(api + '/' + id + '/images', formData)
            getData()
            form.reset()
        } catch (error) {
            console.log(error)
        }
    }

    async function handleDeleteImage(id: number) {
        try {
            await axios.delete(api + '/images/' + id)
            getData()
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div className="min-h-screen bg-gray-100 p-4 md:p-8">
            <div className="mx-auto max-w-6xl">

                <div className="mb-6 flex items-center justify-between">
                    <h1 className="text-3xl font-bold">
                        Todo Management
                    </h1>

                    <button
                        onClick={() => setOpenAdd(true)}
                        className="rounded-lg bg-blue-600 px-5 py-3 text-white"
                    >
                        + Add Todo
                    </button>
                </div>

                <div className="w-full overflow-x-auto rounded-xl shadow-md">
                    <table className="w-full border-collapse bg-white text-left">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="p-4">Image</th>
                                <th className="p-4">Name</th>
                                <th className="p-4">Description</th>
                                <th className="p-4">Status</th>
                                <th className="p-4">Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {todos.map((todo) => (
                                <tr key={todo.id} className="border-t">

                                    <td className="p-4">
                                        <div className="flex flex-wrap gap-2">
                                            {todo.images?.map((img) => (
                                                <div key={img.id}>
                                                    <img
                                                        src={img.url}
                                                        className="h-14 w-14 rounded-lg object-cover"
                                                    />

                                                    <button
                                                        onClick={() => handleDeleteImage(img.id)}
                                                        className="mt-1 rounded bg-red-600 px-2 py-1 text-xs text-white"
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            ))}
                                        </div>

                                        <form
                                            onSubmit={(e) => handleAddImage(e, todo.id)}
                                            className="mt-2"
                                        >
                                            <input
                                                type="file"
                                                accept="image/*"
                                                required
                                                className="w-36 text-xs"
                                            />

                                            <button
                                                type="submit"
                                                className="mt-2 rounded bg-blue-600 px-3 py-2 text-white"
                                            >
                                                Add Image
                                            </button>
                                        </form>
                                    </td>

                                    <td className="p-4 font-semibold">
                                        {todo.name}
                                    </td>

                                    <td className="p-4 text-sm">
                                        {todo.description}
                                    </td>

                                    <td className="p-4">
                                        <div className="flex items-center gap-2">
                                            <input
                                                type="checkbox"
                                                checked={todo.isCompleted}
                                                onChange={() => handleStatus(todo.id)}
                                                className="h-5 w-5 cursor-pointer"
                                            />

                                            <span className={
                                                todo.isCompleted
                                                    ? 'font-semibold text-green-600'
                                                    : 'font-semibold text-red-600'
                                            }>
                                                {todo.isCompleted ? 'Completed' : 'Not Completed'}
                                            </span>
                                        </div>
                                    </td>

                                    <td className="p-4">
                                        <div className="flex flex-wrap gap-2">

                                            <button
                                                onClick={() => handleEdit(todo)}
                                                className="rounded-lg bg-green-600 px-3 py-2 text-white"
                                            >
                                                Edit
                                            </button>

                                            <button
                                                onClick={() => navigate('/todo/' + todo.id)}
                                                className="rounded-lg bg-blue-600 px-3 py-2 text-white"
                                            >
                                                Info
                                            </button>

                                            <button
                                                onClick={() => handleDelete(todo.id)}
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

                {todos.length === 0 && (
                    <p className="mt-6 text-center text-gray-500">
                        No todos found
                    </p>
                )}

                {openAdd && (
                    <div className="fixed inset-0 flex items-center justify-center bg-black/50 p-4">
                        <form
                            onSubmit={handleAdd}
                            className="grid w-full max-w-md gap-4 rounded-xl bg-white p-6"
                        >
                            <h2 className="text-xl font-bold">
                                Add Todo
                            </h2>

                            <input
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Name"
                                required
                                className="rounded-lg border p-3"
                            />

                            <input
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                placeholder="Description"
                                required
                                className="rounded-lg border p-3"
                            />

                            <select
                                value={userId}
                                onChange={(e) => setUserId(e.target.value)}
                                required
                                className="rounded-lg border p-3"
                            >
                                <option value="">Select User</option>

                                {users.map((user) => (
                                    <option key={user.id} value={user.id}>
                                        {user.name}
                                    </option>
                                ))}
                            </select>

                            <input
                                type="file"
                                accept="image/*"
                                className="rounded-lg border p-3"
                            />

                            <div className="flex gap-3">
                                <button
                                    type="submit"
                                    className="flex-1 rounded-lg bg-blue-600 py-3 text-white"
                                >
                                    Add
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setOpenAdd(false)}
                                    className="flex-1 rounded-lg bg-gray-200 py-3"
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                {openEdit && (
                    <div className="fixed inset-0 flex items-center justify-center bg-black/50 p-4">
                        <form
                            onSubmit={handleSave}
                            className="grid w-full max-w-md gap-4 rounded-xl bg-white p-6"
                        >
                            <h2 className="text-xl font-bold">
                                Edit Todo
                            </h2>

                            <input
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Name"
                                required
                                className="rounded-lg border p-3"
                            />

                            <input
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                placeholder="Description"
                                required
                                className="rounded-lg border p-3"
                            />

                            <select
                                value={userId}
                                onChange={(e) => setUserId(e.target.value)}
                                className="rounded-lg border p-3"
                            >
                                {users.map((user) => (
                                    <option key={user.id} value={user.id}>
                                        {user.name}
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
                                    onClick={() => setOpenEdit(false)}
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

export function TodoInfo() {
    const { id } = useParams()
    const [data, setData] = useState<Todo | null>(null)

    async function getInfo() {
        try {
            const res = await axios.get(api + '/' + id)
            setData(res.data.data ?? res.data)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        getInfo()
    }, [id])

    if (!data) {
        return <h1 className="p-10">Loading...</h1>
    }

    return (
        <div className="p-10">
            <h1 className="mb-5 text-3xl font-bold">
                Todo Information
            </h1>

            <div className="rounded-xl border bg-white p-5">
                <h2><b>ID:</b> {data.id}</h2>
                <h2><b>Name:</b> {data.name}</h2>
                <h2><b>Description:</b> {data.description}</h2>
                <h2><b>Status:</b> {data.isCompleted ? 'Completed' : 'Not completed'}</h2>
                <h2><b>Priority:</b> {data.priority}</h2>
                <h2><b>Due Date:</b> {data.dueDate || 'No date'}</h2>

                <h2 className="mt-5 text-xl font-bold">
                    Owner Information
                </h2>

                <h2><b>User ID:</b> {data.owner?.id}</h2>
                <h2><b>User Name:</b> {data.owner?.name}</h2>

                <h2 className="mb-3 mt-5 text-xl font-bold">
                    Images
                </h2>

                <div className="flex flex-wrap gap-3">
                    {data.images?.map((img) => (
                        <img
                            key={img.id}
                            src={img.url}
                            alt="Todo"
                            className="h-32 w-32 rounded-lg object-cover"
                        />
                    ))}
                </div>
            </div>
        </div>
    )
}
