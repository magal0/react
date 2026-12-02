import { useEffect, useState } from "react"
import axios from 'axios'

let apiUsers = "https://test-swagger-2ph6.onrender.com/users"



const Home = () => {
  let [data, setData] = useState([])

  let [name, setName] = useState("")
  let [email, setEmail] = useState("")
  let [password, setPassword] = useState("")
  let [city, setCity] = useState("")

    let [nameE, setNameE] = useState("")
  let [emailE, setEmailE] = useState("")
  let [passwordE, setPasswordE] = useState("")
  let [cityE, setCityE] = useState("")

  let [openEdit,setOpenEdit]=useState(false)
  let [idx,setIdx]=useState(null)

  async function getUsers() {
    try {
      let { data } = await axios.get(apiUsers, {
        headers: {
          Authorization: "Bearer " + localStorage.getItem("access_token")
        }
      })
      setData(data)
    } catch (error) {
      console.error(error);
    }
  }

  async function addUser() {
    try {
      await axios.post(apiUsers, {
        name: name,
        email: email,
        password: password,
        role: "user",
        city: city
      }, {
        headers: {
          Authorization: "Bearer " + localStorage.getItem("access_token")
        }
      })

      getUsers()

      setName("")
      setEmail("")
      setPassword("")
      setCity("")
    } catch (error) {
      console.error(error)
    }
  }

  async function editUser(id) {
    try {
      await axios.put(apiUsers+"/"+idx, {
        name: nameE,
        email: emailE,
        password: passwordE,
        role: "user",
        city: cityE
      }, {
        headers: {
          Authorization: "Bearer " + localStorage.getItem("access_token")
        }
      })

      getUsers()

      setName("")
      setEmail("")
      setPassword("")
      setCity("")
      setOpenEdit(false)
    } catch (error) {
      console.error(error)
    }
  }

  async function deletedUser(id) {
    try {
      await axios.delete(apiUsers + "/" + id,
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("access_token")
          }
        }
      )
      getUsers()
    } catch (error) {
      console.error(error);

    }
  }

  useEffect(() => {
    getUsers()
  }, [])

  function handleidx(e){
    setIdx(e.id)
    setCityE(e.city)
    setPasswordE(e.password)
    setEmailE(e.email)
    setNameE(e.name)
    setOpenEdit(true)
  }

  return (
    <div>

      <div>
        <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />

        <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />

        <input placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />

        <input placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} />

        <button onClick={addUser}>Add User</button>
      </div>

      {
        data.map((user) => {
          return (



            <div key={user.id}>
              <h1>{user.name}</h1>
              <button onClick={() => deletedUser(user.id)}>delete</button>
              <button onClick={() =>handleidx(user) }>edit</button>
            </div>
          )
        })
      }
{
      openEdit?<div>
        <input placeholder="Name" value={nameE} onChange={(e) => setNameE(e.target.value)} />

        <input placeholder="Email" value={emailE} onChange={(e) => setEmailE(e.target.value)} />

        <input placeholder="Password" value={passwordE} onChange={(e) => setPasswordE(e.target.value)} />

        <input placeholder="City" value={cityE} onChange={(e) => setCityE(e.target.value)} />

        <button onClick={()=> editUser()}>Edit User</button>
      </div>:null}

    </div>
  )
}

export default Home