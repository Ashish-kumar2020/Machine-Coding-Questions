import { useState } from "react"
import Star from "./Start"

type RATING_PROP_TYPE = {
    length: number
}

const StartRating = ({length}: RATING_PROP_TYPE) => {
    const [currentSelected, setCurrentSelected] = useState(-1);
    const handleStarSelected = (id: number) => {
       if(id === currentSelected){
        setCurrentSelected(id - 1)
       }else{
        setCurrentSelected(id)
       }
    }
  return (
    <div>
        {
            Array.from({length: length}, (_,index) => <Star key={index} currIdx={index} currentSelected={currentSelected} onClick={handleStarSelected} onHover={handleStarSelected}/>)
        }
    </div>

  )
}

export default StartRating