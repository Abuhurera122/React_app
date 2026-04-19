import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Header from '../component/Header';
import customHook from './customHook';

function Home() {
    const [products, SetProducts] = useState([]);
   const { count, increment } = customHook(0); 

    const fetchProducts = async() => {
        try {
            const response = await axios.get("https://dummyjson.com/products");
            console.log("Products response:", response.data);
            SetProducts(response?.data?.products);
        } catch (error) {
            console.error("Error fetching products:", error);
        }
    }
useEffect(() => {
    fetchProducts();
},[]);



console.log("Products state:", products);
  return (
    <>
    <div>
        <Header/>
    </div>
    <h2>Count: {count}</h2>
            <button onClick={increment}>Increase Count</button>

   <div style={style.productsContainer}>
  {products && products.map((items) => {
    return (
      <div key={items?.id} style={style.productCard}> 
        <img 
          src={items?.images[0]} 
          alt="image" 
          style={style.image}
        />
        <h1>{items?.title}</h1>
        <h1>Price: ${items?.price}</h1>
        {/* <img src={items?.thumbnail} alt="thumbnail" style={style.thumbnail} /> */}
      </div>
    )
  })}
</div>  
    </>
    

  )
}

export default Home

const style = {
  productsContainer: {
    display: 'flex',
    flexWrap: 'wrap',      
    justifyContent: 'space-between',
    gap: '20px',
    padding: 20
  },

  productCard: {
    width: '30%',           
    border: '1px solid black',
    padding: 10,
    borderRadius: 5,
    boxSizing: 'border-box',
    cursor:"pointer"
  },

  image: {
    width: '100%',
    height: 250,
    objectFit: 'cover'
  }
}