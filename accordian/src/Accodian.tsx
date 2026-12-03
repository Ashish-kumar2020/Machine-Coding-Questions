import { useState } from "react"

type ACCORDION_PROP_DATA = {
     id: number,
    title: string,
    content: string
}

type ACCORDION_PROP = {
   data: ACCORDION_PROP_DATA[]
}

const Accodian = ({data}: ACCORDION_PROP) => {
   const [selectedId, setSelectedId] = useState<number[]>([]);

    const handleAccordion = (id: number) => {
        // setSelectedId((prev) => prev === id ? null : id);
        setSelectedId((prev) => prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id])
    }

  return (
    <div>
        {
            data.map((ele) => 
                <div key={ele.id}>
                    <button className="acc-title" onClick={() => handleAccordion(ele.id)} aria-expanded={selectedId.includes(ele.id)}>
                        {ele.title}
                    </button>
                   {selectedId.includes(ele.id) &&  <div className="acc-content">
                        {ele.content}
                    </div>}
                </div>
            
            )
        }

    </div>
  )
}

export default Accodian