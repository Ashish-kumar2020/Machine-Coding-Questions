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
   const [selectedId, setSelectedId] = useState<number | null>(
  data[0]?.id ?? null
);

    const handleAccordion = (id: number) => {
        setSelectedId((prev) => prev === id ? null : id);

    }
  return (
    <div>
        
        {
            data.map((ele) => 
                
                <div key={ele.id}>
                    <button className="acc-title" onClick={() => handleAccordion(ele.id)}>
                        {ele.title}
                    </button>
                   {selectedId === ele.id &&  <div className="acc-content">
                        {ele.content}
                    </div>}

                </div>
            
            )
        }

    </div>
  )
}

export default Accodian