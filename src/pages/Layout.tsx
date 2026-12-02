import React from 'react'
import { Link, Outlet } from 'react-router'

const Layout = () => {
  return (
    <div>
            {/* <Link to={"/"}></Link> */}
            <Link to={"/home"}>Users</Link>
            <Link to={"/about"}>Catalogs</Link>
            <Link to={"/todos"}>Products</Link>
            <Outlet/>
           </div>
  )
}

export default Layout