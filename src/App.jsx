import { useEffect,useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Filter from './components/Filter'
import Cards from './components/Cards'
import { toast } from 'react-toastify'
import { apiUrl ,filterData } from './data'


function App() {
const [courses , setCourses] = useState(null);
const [categary , setCategary] = useState("All");

useEffect(() =>{
  const fetchdata =async()=>{
    try{
      const res = await fetch(apiUrl);
      const output = await res.json();
        setCourses(output.data)
    }
    catch(error){
      console.log(error);
      toast.error("Something Went Wrong!!")
    }
  }
  fetchdata();
},[]);

  return (
    <div className='maindiv'>
      <Navbar/>
      <Filter filterdata = {filterData}  categary={categary} setCategary={setCategary} />
      <Cards courses={courses} categary={categary} />
    </div>
  )
}

export default App
