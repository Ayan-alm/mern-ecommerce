import {useEffect, useState} from 'react';
import api from '../api/axios';
import { Link } from "react-router";

export default function ProductList(){
    
    const [products, setProducts] = useState([]);

    const loadProducts = async () => {

        const response = await api.get('/products');
        setProducts(response.data);
    }

    const deletedProduct = async (id) => {
       try{
       await api.delete(`/products/delete/${id}`);;
        loadProducts();
    }    catch (error){
        console.error('Error deleting product:', error);
       }

    }

    useEffect (() => {
        loadProducts();

    },[])

    return (

        <div className='max-w-4xl mt-10 mx-auto'>
            <div className='flex justify-between items-center mb-6'>
                <h2 className='text-2xl font-bold'>Product List</h2>
                <Link to="/admin/products/add" className='bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition duration-200'>Add Product</Link>
        
            </div>

            <table className='w-full border-collapse'>
                <thead>
                    <tr>
                        <th className='border px-4 py-2'>Title</th>
                        <th className='border px-4 py-2'>Price</th>
                        <th className='border px-4 py-2'>Stock</th>
                        <th className='border px-4 py-2'>Action</th>

                        </tr>
                        </thead>
                        <tbody>
                            {products.map((product) => (
                                <tr key={product._id}>
                                    <td className='border px-4 py-2'>{product.title}</td>   
                                    <td className='border px-4 py-2'>{product.price}</td>
                                    <td className='border px-4 py-2'>{product.stock}</td>
                                    <td className='border px-4 py-2'>
                                        <Link to={`/admin/products/edit/${product._id}`} className='bg-green-500 text-white px-2 py-1 rounded-md hover:bg-green-600 transition duration-200 mr-2'>Edit</Link>
                                        <button onClick= { () => deletedProduct(product._id)} className='bg-red-500 text-white px-2 py-1 rounded-md hover:bg-red-600 transition duration-200'>Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>    
                        </table>

        </div>
    )
}