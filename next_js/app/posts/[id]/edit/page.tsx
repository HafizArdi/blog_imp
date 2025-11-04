'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import api from '@/lib/api';

export default function EditPost(){
    const params=useParams();
    const id=params?.id as string;
    const router=useRouter();
    const [title,setTitle] = useState('');
    const [body,setBody] = useState('');
    const [error,setError] = useState<string|null>(null);
    
    useEffect(()=> {
            api.get(`/posts/${id}`).then(res=>{setTitle(res.data.title);
            setBody(res.data.body);
        });
    },[id]);

    async function submit(e:React.FormEvent){
        e.preventDefault();
        
        try{
            await api.put(`/posts/${id}`,{title,body});
            router.push(`/posts/${id}`);
        }catch(err:any){
            setError(err?.response?.data?.message??'Failed');
        }
    }

    return(
        <div className='max-w-xl'>
            <h1 className='text-2xl font-semibold mb-4'>Edit Post</h1>
            <form onSubmit={submit} className='space-y-3'>
                <input className='input input-bordered w-full' value={title} onChange={e=>setTitle(e.target.value)} placeholder='Title' />
                <textarea className='textarea textarea-bordered w-full min-h-48' value={body} onChange={e=>setBody(e.target.value)} placeholder='Body' />
                    {error &&
                        <div className='alert alert-error'>{error}</div>
                    }
                    
                    <button className='btn btn-primary' type='submit'>Save</button>
            </form>
        </div>
    );
}