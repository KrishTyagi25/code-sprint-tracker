import {BrowserRouter, Routes, Route} from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Analytics from "./pages/Analytics";
import Navbar from "./components/layout/Navbar";
import Layout from "./components/layout/Layout";

function App(){

 
  
  return(

    

<div className="min-h-screen bg-gray-100 dark:bg-gray-900 dark:text-white transition-all duration-300">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">      

    <BrowserRouter>
    <Routes>
      <Route 
        path="/"
        element = {
          <Layout>
            <Dashboard/>
          </Layout>
        }/>
      <Route 
        path="/analytics"
        element={
          <Layout>
            <Analytics/>
          </Layout>
        } />
    </Routes>
    </BrowserRouter>
    </div>
  </div>



  )
}

export default App;