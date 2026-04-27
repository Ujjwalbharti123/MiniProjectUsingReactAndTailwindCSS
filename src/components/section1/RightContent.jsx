
import RightCard from './RightCard'

const RightContent = (props) => {
  return (
    <div className="h-full w-2/3 p-6 flex flex-nowrap gap-10 overflow-x-auto bg-blue-100 rounded-2xl">
      {props.users.map(function(elem ,idx){
        return <RightCard key={idx} id={idx} img={elem.img} tag={elem.tag}/>
      })}
      
     

    </div>
  )
}

export default RightContent