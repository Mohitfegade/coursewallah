import './Filter.css'

const Filter = ({filterdata , setCategary}) => {

function filterhandler(title){
  setCategary(title)
}

  return (
    <div className="filterbar">
      {filterdata.map((data)=>{
       return <button className="button-40" role="button" key={data.id} onClick={() => filterhandler(data.title)}>{data.title}</button>
      })}
    </div>
  )
}

export default Filter
