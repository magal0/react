import { useEffect, useState } from "react"
import axios from 'axios'

let apiUsers = "https://test-swagger-2ph6.onrender.com/users"

const Home = () => {
  let [data, setData] = useState([])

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

  async function deletedUser(id) {
    try {
      let { data } = await axios.delete(apiUsers + "/" + id,
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("access_token")
          }
        }
      )
      setData(data)
    } catch (error) {
      console.error(error);

    }
  }

  useEffect(() => {
    getUsers()
  }, [])
  return (
    <div>
      {
        data.map((user) => {
          return (
            <div key={user.id}>
              <h1>{user.name}</h1>
              <button onClick={() => deletedUser(user.id)}>delete</button>
            </div>
          )
        })
      }
    </div>
  )
}

export default Home