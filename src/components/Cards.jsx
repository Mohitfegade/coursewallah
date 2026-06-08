import {useState} from 'react'
import Card from './Card';
import './Cards.css'

const Cards = ({courses , categary}) => {
 const [likedCourses ,setLikedCourses] = useState([]);

 
if (!courses) {
    return <div>Loading...</div>;
  }
    
    const getCourses = ()=> {
      if(categary=="All"){
      let allCourses = [];
        Object.values(courses).forEach((courseCategory => {
            courseCategory.forEach((course) => {
                allCourses.push(course);
            })
        }))
        return allCourses
      }else{
        return courses[categary];
      }
    }

  return (
    <div className='Cards'>
      {getCourses().map((course) => {
       return <Card key={course.id} course={course} likedCourses={likedCourses} setLikedCourses={setLikedCourses}/>;
      })}
    </div>
  )
}

export default Cards
