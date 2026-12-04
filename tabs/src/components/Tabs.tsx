import { useState } from "react"

type TAB_PROPS_PROPERTY = {
    id: number,
    title: string,
    content: string,
}

type TABS_PROP = {
    data: TAB_PROPS_PROPERTY[]
}

const Tabs = ({data}: TABS_PROP) => {
    console.log(data)

    const [isActiveTabId, setIsActiveTabId] = useState<number | null>(1);
    const handleTabChange = (id: number) => {
        setIsActiveTabId((prev) => prev === id ? null : id);
    }
  return (
    <div style={{display: "flex", justifyContent: "center", gap: "12px"}}>
        {
            data.map((tab) => (
                <div key={tab.id}>
                    <button onClick={() => handleTabChange(tab.id)}>{tab.title}</button>
                    <div>
                       {isActiveTabId === tab.id &&  <span>{tab.content}</span>}
                    </div>
                </div>
               
            ))
        }
    </div>
  )
}

export default Tabs