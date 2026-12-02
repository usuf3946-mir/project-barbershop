
import React, { useEffect, useState } from 'react'
import axios from 'axios'

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

let userApi = 'https://test-swagger-2ph6.onrender.com/users'

type User = {
  id: number,
  name: string,
  email: string,
  city: string
}

export const Users = () => {

  const [data, setData] = useState<User[]>([])

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [city, setCity] = useState('')

  const [editId, setEditId] = useState<number | null>(null)

  const token = localStorage.getItem('access_token')

  const config = {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }

  
  async function getUser() {
    try {
      const { data } = await axios.get(userApi, config)
      setData(data)
    } catch (error) {
      console.log(error)
    }
  }

  async function saveUser(e: React.FormEvent) {
    e.preventDefault()
    const user = {
      name,
      email,
      city
    }

    try {
      if (editId !== null) {
    
        await axios.put(`${userApi}/${editId}`, user, config)
      } else {
        
        await axios.post(userApi, user, config)
      }

      setName('')
      setEmail('')
      setCity('')
      setEditId(null)

      getUser()

    } catch (error) {
      console.log(error)
    }
  }


  async function delUser(id: number) {
    try {
      await axios.delete(`${userApi}/${id}`, config)
      getUser()
    } catch (error) {
      console.log(error)
    }
  }

 
  function editUser(user: User) {
    setName(user.name)
    setEmail(user.email)
    setCity(user.city)
    setEditId(user.id)
  }

  useEffect(() => {
    getUser()
  }, [])

  return (
    <div className="">

      <form onSubmit={saveUser} className="flex gap-3 flex-wrap">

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
            onClick={() => {
              setEditId(null)
              setName('')
              setEmail('')
              setCity('')
            }}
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

          {data.map((e) => (
            <TableRow key={e.id}>

              <TableCell>{e.name}</TableCell>
              <TableCell>{e.email}</TableCell>
              <TableCell>{e.city}</TableCell>
              <TableCell>{e.role}</TableCell>

              <TableCell className="flex gap-2">

                <Button
                  onClick={() => editUser(e)}
                  variant="outline"
                >
                  EDIT
                </Button>

                <Button
                  onClick={() => delUser(e.id)}
                  variant="destructive"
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
