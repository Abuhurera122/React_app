import axios from 'axios';
import React, { useEffect, useState } from 'react'

function Test() {

    const [data, SetData] = useState(null);

    const fetchData = async ()=> {
    try {
       const respsone =  await axios.get("https://jsonplaceholder.typicode.com/users");
       console.log("response", respsone);
       SetData(respsone?.data);
    } catch (error) {
       console.error("Error fetching data:", error);
    }
 }
    useEffect( () => {
   fetchData();
    
    }, []);

    console.log("data", data);
    

  return (
    <div>
        {data && data.map((item) => (
            <div key={item?.id}>
                <p> Name: {item?.name}</p>
            </div>
        ))}    </div>
  )
}

export default Test