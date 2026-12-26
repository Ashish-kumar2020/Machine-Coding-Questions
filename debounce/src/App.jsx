import { useState } from "react";
import "./App.css";
import { useFetch } from "./hooks/useFetch";
import { useDebounce } from "./hooks/useDebounce";

function App() {
  const url = "https://dummyjson.com/products";

  const [searchItem, setSearchItem] = useState("");

  const { loading, error, data } = useFetch({ url });


  const debouncedName = useDebounce(searchItem, 1000);

  const filteredData = data.filter((item) =>
    // console.log(item)
    item.title.toLowerCase().includes(debouncedName.toLowerCase()),
  );

  const handleSearch = (e) => {
    setSearchItem(e.target.value)
  }

  if (loading) {
    return <h1>Loading Productss....</h1>;
  }

  if (error) {
    return <span>{error}</span>;
  }

  return (
    <>
      <div>
        <h3>Debounce Machine Coding Question</h3>
      </div>

      <div>
        <input
          type="text"
          value={searchItem}
         onChange={handleSearch}
          placeholder="Search Product...."
        />
      </div>
      <div>
        {filteredData?.map((item) => (
          <div key={item.id}>{item.title}</div>
        ))}
      </div>
    </>
  );
}

export default App;
