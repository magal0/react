import { createBrowserRouter, Link, Outlet } from 'react-router';
import { RouterProvider } from "react-router/dom";
import Auth from './pages/Auth';
import About from './pages/About';
import Todos from './pages/Todo';
import TodoById from './pages/TodoById';
import Layout from './pages/Layout';
import Home from './pages/Home';
import Login from './pages/Login';
import Todo from './pages/Todo';

const App = () => {

    const router = createBrowserRouter([
        {
           path:"/",
           element:<Layout/>,
           children:[
            {
                index:true,
                element: <Home/>  ,
           },
              {
                  path: "/about",
                  element:<Auth>

                    <About/>
                  </Auth>
                    ,
                },
                {
                  path: "/login",
                  element: <Login/>,
                },
                {
                    path:"todos",
                    element:
                    <Auth>

                    <Todo/>
                    </Auth>
                },
                {
                    path:"todos/:id",
                    element:
                    <Auth>
                      
                    <TodoById/>
                    </Auth>
                },

           ]

        },
        {
            path:"*",
            element:<div>NOT FOUND</div>
        }
      
      ]);


  return (
   <RouterProvider router={router}/>
  )
}

export default App
