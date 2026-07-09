import {useState} from 'react';
import api from '../api/axios';


export default function Signup() {
    const [form, setForm] = useState({
        name: '',
        email: '',
        password: '',
    })

    const [msg, setMsg] = useState('');

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        })

    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await api.post('/auth/signup', form);
            setMsg(response.data.message);

        }catch (error){
            setMsg(error.response?.data?.message || 'An error occurred');
        }
    }

    return (

        <div className='flex items-center justify-center min-h-screen bg-gray-100 px-4'>
            <div className='bg-white rounded-lg p-8 shadow-md w-full max-w-sm'>
                <h2 className='text-2xl font-bold mb-6 text-center'>Sign Up</h2>
                {msg && (
                    <div className='mb-4 text-sm text-center text-blue-600 font-medium'>{msg}</div>
                )}
                <form onSubmit= {handleSubmit} className='space-y-4'>

                    <input
                      name= 'name'
                      placeholder= 'Enter your name'
                      value= {form.name}
                      onChange= {handleChange}
                      className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none'
                      required
                    />
                    <input
                      name= 'email'
                      placeholder= 'Enter your email'
                      value= {form.email}
                      onChange= {handleChange}
                      className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none'
                      required
                    />
                    <input
                      name= 'password'
                      type= 'password'
                      placeholder= 'Enter your password'
                      value= {form.password}
                      onChange= {handleChange}
                      className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none'
                      required
                    />
                    <button type='submit' className='w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition duration-200'>Sign Up</button>
                </form>
            </div>
        </div>
    )
}