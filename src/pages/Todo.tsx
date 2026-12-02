import { useEffect, useState } from "react"
let api = 'https://test-swagger-2ph6.onrender.com/products'
let catalogApi = 'https://test-swagger-2ph6.onrender.com/catalogs'
import axios from "axios"
const Todo = () => {
  let [data, setData] = useState([])
  let [dataTotalPage, setDataTotalPage] = useState(5)
  let [dataLimit, setDataLimit] = useState(5)
  let [dataPage, setDataPage] = useState(1)
  let [search,setSearch]=useState("")
  let [catalog,setCatalog]=useState([])
  let [catalogId,setCatalogId]=useState(catalog[0]?.id)


  async function get() {
    try {
      let { data } = await axios.get(api + `?page=${dataPage}&limit=${dataLimit}&search=${search}&catalogId=${catalogId}`, {
        headers: {
          Authorization: "Bearer " + localStorage.getItem("access_token")
        }
      })
      setData(data.data)
      setDataTotalPage(data.totalPages)
      if (dataPage > data.totalPages) {
        setDataPage(data.totalPages)
      }
    } catch (error) {
      console.error(error);

    }
  }

  useEffect(() => {
    get()
  }, [dataPage, dataLimit,search,catalogId])

  async function getCatalogs() {
    try {
      let {data}=await axios.get(catalogApi)
      setCatalog(data)
    } catch (error) {
      console.error(error);
      
    }
  }

  useEffect(()=>{
    getCatalogs()
  },[])


  

  return (
    <div>
      <input type="text" value={search} onChange={(e)=>setSearch(e.target.value)} placeholder="Search..." />
      <select onChange={(e)=>setCatalogId(e.target.value)}>
        {
          catalog.map((e)=>{
            return(
              <option value={e.id}>{e.name}</option>
            )
          })
        }
      </select>
      <div>
        {
          data.map((e) => {
            return (
              <div key={e.id}>
                <p>{e.id}</p>
                <h1>{e.name}</h1>
              </div>
            )
          })
        }

        

        <div>
          <select onChange={(e) => setDataLimit(e.target.value)}>
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="20">20</option>
            <option value="50">50</option>
          </select>
        </div>

        <div>
          {Array(dataTotalPage).fill().map((_, i) => i + 1).map((e, i) => {
            return <button onClick={() => setDataPage(e)}
              className={`p-5 border rounded-xl cursor-pointer ${dataPage == e ? "bg-gray-100" : ""} `}>
              {e}</button>
          })}
        </div>

      </div>
    </div>
  )
}

export default Todo
