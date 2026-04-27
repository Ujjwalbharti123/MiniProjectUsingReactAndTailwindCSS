

const RightCardContent = (props) => {
  return (
    <div className="absolute top-0 left-0 h-full w-full  p-8 flex flex-col justify-between">
        <h2 className="bg-gray-200 rounded-full flex items-center justify-center h-8 w-7 text-xl font-bold">{props.id+1}</h2>
        <div className="mt-auto">
          <p className="text-lx text-white mb-10 leading-normal">Lorem ipsum dolor sit amet consectetur adipisicing elit. Rerum labore sapiente dolore tenetur necessitatibus autem!</p>
        </div>
        <div className="flex justify-between">
          <button className="bg-blue-500 text-white font-medium px-8 py-2 rounded-full">{props.tag}</button>
          <button className="bg-blue-500 text-white font-semibold px-3 py-2 rounded-full"><i className="ri-arrow-right-line"></i></button> 

          </div>

      </div>
  )
}

export default RightCardContent