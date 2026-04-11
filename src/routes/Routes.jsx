import { createBrowserRouter } from "react-router";
import Layout from "../components/layout/Layout";
import Books from "../pages/Books/Books";
import HomePage from "../pages/HomePage/HomePage";
import ErrorPage from "../pages/errorPage/errorpage";
import BookDetails from "../pages/bookDetail/BookDetails";
export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout></Layout>,
    children :[
      {
        index:true,
        element:<HomePage></HomePage>
      },
      {
        path:'books',
        element:<Books></Books>
      },
      {
        path:'/bookDetails/:id',
        Component: BookDetails,
        loader: ()=>fetch('/booksData.json')
      }
    ],
    errorElement:<ErrorPage></ErrorPage>
  },
]);
