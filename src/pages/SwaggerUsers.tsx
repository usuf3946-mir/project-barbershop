
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import type { RootState, AppDispatch } from '../store/store'

import {
    getUsers,
    addUser,
    editUser,
    deleteUser,
    setSearch
} from '../store/userSlice'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter
} from '@/components/ui/dialog'

const SwaggerUsers = () => {
    const dispatch = useDispatch<AppDispatch>()

    const { data, isLoading, isSaving, isDeleting, searchInp, error } =
        useSelector((state: RootState) => state.users)

    const [open, setOpen] = useState(false)
    const [editId, setEditId] = useState<number | null>(null)

    const [name, setName] = useState('')
    const [age, setAge] = useState(0)

    useEffect(() => {
        dispatch(getUsers())
    }, [dispatch])

    const filteredUsers = data.filter((user) =>
        user.name.toLowerCase().includes(searchInp.toLowerCase().trim())
    )

    const handleAdd = () => {
        setEditId(null)
        setName('')
        setAge(0)
        setOpen(true)
    }

    const handleEdit = (user: typeof data[number]) => {
        setEditId(user.id)
        setName(user.name)
        setAge(user.age)
        setOpen(true)
    }

    const handleSave = async () => {
        if (!name.trim() || age <= 0) {
            return
        }

        try {
            if (editId !== null) {
                await dispatch(editUser({
                    id: editId,
                    name: name,
                    age: age
                })).unwrap()
            } else {
                await dispatch(addUser({
                    name: name,
                    age: age
                })).unwrap()
            }

            setOpen(false)
            setName('')
            setAge(0)
            setEditId(null)
        } catch (error) {
            console.error(error)
        }
    }

    const handleDelete = async (id: number) => {
        try {
            await dispatch(deleteUser(id)).unwrap()
        } catch (error) {
            console.error(error)
        }
    }

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <div className="mx-auto max-w-5xl">

                <div className="mb-6 flex items-center justify-between">
                    <h1 className="text-3xl font-bold">
                        Swagger Users CRUD
                    </h1>

                    <Button onClick={handleAdd}>
                        + Add User
                    </Button>
                </div>

                <Input
                    placeholder="Search users..."
                    value={searchInp}
                    onChange={(e) =>
                        dispatch(setSearch(e.target.value))
                    }
                    className="mb-6 bg-white"
                />

                <Dialog open={open} onOpenChange={setOpen}>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>
                                {editId !== null ? 'Edit User' : 'Add User'}
                            </DialogTitle>
                        </DialogHeader>

                        <div className="flex flex-col gap-4 py-3">
                            <Input
                                placeholder="Name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />

                            <Input
                                type="number"
                                placeholder="Age"
                                value={age || ''}
                                onChange={(e) =>
                                    setAge(Number(e.target.value))
                                }
                            />
                        </div>

                        <DialogFooter>
                            <Button
                                variant="outline"
                                onClick={() => setOpen(false)}
                            >
                                Cancel
                            </Button>

                            <Button
                                onClick={handleSave}
                                disabled={isSaving}
                            >
                                {isSaving ? 'Saving...' : 'Save'}
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>

                {isLoading && (
                    <p className="py-10 text-center">Loading...</p>
                )}

                {error && (
                    <p className="mb-4 text-red-500">{error}</p>
                )}

                {!isLoading && (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {filteredUsers.map((user) => (
                            <div
                                key={user.id}
                                className="rounded-xl border bg-white p-5 shadow-sm"
                            >
                                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-xl font-bold text-blue-600">
                                    {user.name.charAt(0).toUpperCase()}
                                </div>

                                <h2 className="text-lg font-semibold">
                                    {user.name}
                                </h2>

                                <p className="mt-1 text-gray-500">
                                    Age: {user.age}
                                </p>

                                <div className="mt-4 flex gap-2">
                                    <Button
                                        variant="outline"
                                        onClick={() => handleEdit(user)}
                                        disabled={isSaving || isDeleting}
                                    >
                                        Edit
                                    </Button>

                                    <Button
                                        variant="destructive"
                                        onClick={() => handleDelete(user.id)}
                                        disabled={isDeleting}
                                    >
                                        {isDeleting ? 'Deleting...' : 'Delete'}
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {!isLoading && filteredUsers.length === 0 && (
                    <p className="mt-6 text-center text-gray-500">
                        Users not found
                    </p>
                )}

            </div>
        </div>
    )
}

export default SwaggerUsers
