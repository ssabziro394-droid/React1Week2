import { useEffect, useState } from 'react'
import './App.css'
import axios from 'axios'
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';




function App() {
  const api = "http://localhost:3001/data"
  const [data, setData] = useState([])
  const [triger, setTriger] = useState(false)
  const [edit, setEdit] = useState(null)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [serch, setSerch] = useState("")


  const filteredData = data.filter(el =>
    (el.name + el.email).toLowerCase().includes(serch.trim().toLowerCase())
  )



  async function GetUser() {
    try {
      const { data } = await axios.get(api)
      setData(data)
    } catch (error) {
      console.error(error);
    }
  }

  async function Deletuser(id) {
    try {
      await axios.delete(`${api}/${id}`)
    } catch (error) {
      console.error(error);
    }
    GetUser()
  }

  async function Postuser(obj) {
    try {
      await axios.post(api, obj)
    } catch (error) {
      console.error(error);
    }
    GetUser()
  }


  async function EditUser(id, obj) {
    try {
      await axios.put(`${api}/${id}`, obj)
      GetUser()
    } catch (error) {
      console.error(error);
    }
  }


  function filt(el) {
    setEdit(el)
    setName(el.name)
    setEmail(el.email)
  }


  const addUser = (event) => {
    event.preventDefault()
    let obj = {
      id: Date.now(),
      name: event.target["name"].value,
      email: event.target["email"].value,
    }
    if (edit) {
      EditUser(edit.id, obj)
      setEdit(null)
    }
    else {
      obj.id = Date.now()
      Postuser(obj)
    }

  }


  useEffect(() => {
    if (triger) {
      GetUser()
    }
    return () => {
      setTriger(true)
    }
  }, [triger])

  return (
    <>
      <form className='w-[60%] m-auto flex gap-[20px] mt-[20px] items-center  ' onSubmit={addUser}>
        <TextField value={serch} onChange={(el) => setSerch(el.target.value)} size="small" id="outlined-basic" label="🔍" variant="outlined" name='serch' placeholder='🔍' />
        <TextField onChange={(el) => setName(el.target.value)} value={name} size="small" id="outlined-basic" label="Name" variant="outlined" name='name' placeholder='Name User' type='text' />
        <TextField onChange={(el) => setEmail(el.target.value)} value={email} size="small" id="outlined-basic" label="Email" variant="outlined" name='email' placeholder='Email' type='email' />
        <Button variant="contained" className='border-2' type='submit'>Add User</Button>
      </form>
      <table className='w-[60%] m-auto border-2 text-center mt-[20px]'>

        <thead>
          <tr className='border-2'>
            <th className='border-2'>id</th>
            <th className='border-2'>Name</th>
            <th className='border-2'>Email</th>
            <th className='border-2'>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredData.map((el) => (
            <tr key={el.id}>
              <td className='border-2'>{el.id}</td>
              <td className='border-2'>{el.name}</td>
              <td className='border-2'>{el.email}</td>
              <td className='border-2'>
                <button onClick={() => Deletuser(el.id)}>🗑️</button>
                <button onClick={() => filt(el)}>✏️</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}

export default App
