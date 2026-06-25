
import React, { useEffect, useState } from 'react'
import Spinner from '../components/Spinner';
import Product from '../components/Product';

const Home = () => {
    const [loading, setLoading]= useState(false);
    const [posts, setPosts]= useState([]);
    const API_URL= "https://fakestoreapi.com/products";
async function fetchProductData(){
    setLoading(true);
    const res= await fetch(API_URL);
    const data = await res.json();
    console.log(data);
    setPosts(data);
    setLoading(false);

}
useEffect(()=>{
fetchProductData();
},[])


  return (
    <div>
    
    
{
  loading ? (
    <Spinner />
  ) : posts.length > 0 ? (
    <div className='grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 max-w-6xl p-2 mx-auto space-x-5 space-y-10 min-h-[50vh]'>
      {posts.map((post) => (
        <Product key={post.id} post={post} />
      ))}
    </div>
  ) : (
    <div className='flex justify-center items-center'>
      <p>No Data Found</p>
    </div>
  )
}
    
    </div>
  )
}

export default Home
