import { useState } from 'react'
import type { FormEvent } from 'react'

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

import { useUserStore } from '@/store/userStore'

const Users = () => {

  const data = useUserStore((state) => state.data)
  const addUser = useUserStore((state) => state.addUser)
  const editUser = useUserStore((state) => state.editUser)
  const deleteUser = useUserStore((state) => state.deleteUser)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [city, setCity] = useState('')

  const [editId, setEditId] = useState<number | null>(null)

  // CREATE / UPDATE
  function saveUser(e: FormEvent) {
    e.preventDefault()

    const user = {
      name,
      email,
      city
    }

    if (editId !== null) {
      editUser(editId, user)
    } else {
      addUser(user)
    }

    setName('')
    setEmail('')
    setCity('')
    setEditId(null)
  }

  // EDIT
  function handleEdit(user: typeof data[number]) {
    setName(user.name)
    setEmail(user.email)
    setCity(user.city)
    setEditId(user.id)
  }

  // DELETE
  function handleDelete(id: number) {
    deleteUser(id)
  }

  // CANCEL
  function cancelEdit() {
    setName('')
    setEmail('')
    setCity('')
    setEditId(null)
  }

  return (
    <div className="p-5">

      <form
        onSubmit={saveUser}
        className="flex gap-3 flex-wrap mb-5"
      >

        <Input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <Input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <Input
          placeholder="City"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <Button type="submit">
          {editId !== null ? 'UPDATE' : 'ADD USER'}
        </Button>

        {editId !== null && (
          <Button
            type="button"
            variant="outline"
            onClick={cancelEdit}
          >
            CANCEL
          </Button>
        )}

      </form>

      <Table>

        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>City</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>

          {data.map((user) => (
            <TableRow key={user.id}>

              <TableCell>{user.name}</TableCell>
              <TableCell>{user.email}</TableCell>
              <TableCell>{user.city}</TableCell>
              <TableCell>{user.role ?? '-'}</TableCell>

              <TableCell className="flex gap-2">

                <Button
                  variant="outline"
                  onClick={() => handleEdit(user)}
                >
                  EDIT
                </Button>

                <Button
                  variant="destructive"
                  onClick={() => handleDelete(user.id)}
                >
                  DELETE
                </Button>

              </TableCell>

            </TableRow>
          ))}

        </TableBody>

      </Table>

    </div>
  )
}

export default Users