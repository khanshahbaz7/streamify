import { useQuery } from '@tanstack/react-query'
import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { api } from '../lib/axios';

const HomePage = () => {
  const {data} = useQuery({queryKey: ['users'], queryFn: async () => {
    const res = await api.get("/auth/me");
    return <res className="data"></res>;
  }, retry : false});

  console.log(data);
  return (
    <div>
      HomePage     
    </div>
  )
}

export default HomePage