import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import React from 'react'

const App = () => {




  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['users'], 
    queryFn: () => axios.get('https://69080b1eb49bea95fbf23575.mockapi.io/api/v1/nameprice').then(res => res.data), // 2. Funksiya
  });

  if (isLoading) return <div>Yuklanmoqda...</div>;
  if (isError) return <div>Xatolik yuz berdi: {error.message}</div>;

  return (
  <div className="grid grid-cols-3 gap-5">
  {data.map((user) => (
    <div key={user.id}>
      <img src={user.img} alt="" />
      <p>{user.name}</p>
    </div>
  ))}
</div>

  );

}

export default App