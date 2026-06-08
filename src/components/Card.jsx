
import { useState } from "react";
import { FcLike, FcLikePlaceholder } from "react-icons/fc";
import { toast } from "react-toastify";
import "./Card.css";
const Card = ({ course, likedCourses, setLikedCourses }) => {
  const [readMore, setReadMore] = useState(false);
  const description = readMore
    ? course.description
    : `${course.description.substring(0, 100)}...`;
  // let likedcourses = course.likedcourses;
  // let setLikedCourses = course.setLikedCourses;
  function readmorehandler() {
    setReadMore(!readMore);
  }

  function clickhandler() {
    if (likedCourses.includes(course.id)) {
      setLikedCourses((prev) => prev.filter((cid) => cid !== course.id));
      toast.warning("Liked Removed!!");
    } else {
      setLikedCourses((prev) => [...prev, course.id]);
      toast.success("Course Liked!!");
    }
  }

  return (
    <div className="maincard">
      <div>
        <img src={course.image.url}></img>
        <div className="likediv">
          <button className="like" onClick={clickhandler}>
            {" "}
            {likedCourses.includes(course.id) ? (
              <FcLike />
            ) : (
              <FcLikePlaceholder />
            )}
          </button>
        </div>
      </div>
      <div>
        <p className="title">{course.title}</p>
        <p className="discription">
          {description}
          <span className="read-more" onClick={readmorehandler}>
            {readMore ? ` show less` : ` read more`}
          </span>
        </p>
      </div>
    </div>
  );
};

export default Card;
