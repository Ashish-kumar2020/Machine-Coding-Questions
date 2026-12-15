import { useState } from "react"
import useFetchAPI from "../hooks/useFetch";

type Product = {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
};

type ProductResponse = {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
};

const SearchFilter = () => {

    const [searchInput, setSearchInput] = useState("");
    const url = `https://dummyjson.com/products/search?q=${searchInput}`;

    const {data, loading,error} = useFetchAPI<ProductResponse>({url});


    const handleSearchInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchInput(e.target.value)
    }

    if(error){
        return <div>{error}</div>
    }

  return (
    <div>
        
        <div>
            <input type="text" placeholder="Search Product...." value={searchInput} onChange={handleSearchInput}/>
        </div>

        {loading && <span>Loading Products....</span>}
        <div>
            {
                data?.products.map((prod) => (
                    <div key={prod.id}>
                        <img src={prod.thumbnail} alt={prod.title} />
                        <li>{prod.title}</li>
                    </div>
                ))
            }
            {!loading && data?.products.length === 0 && <div>No Products Available</div>}
        </div>
    </div>
  )
}

export default SearchFilter