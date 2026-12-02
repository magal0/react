import { useEffect, useState } from "react"
import axios from "axios"

let api = "https://test-swagger-2ph6.onrender.com/catalogs"
const About = () => {
  let [data, setData] = useState([])

  async function get() {
    try {
      let { data } = await axios.get(api, {
        headers: {
          Authorization: "Bearer " + localStorage.getItem("access_token")
        }
      })
      setData(data)
    } catch (error) {
      console.error(error);

    }
  }

  useEffect(()=>{
    get()
  },[])
  return (
    <div>
      <div>
        {
          data.map((e)=>{
            return(
              <div key={e.id}>
                <h1>{e.name}</h1>
              </div>
            )
          })
        }
      </div>
    </div>
  )
}

export default About