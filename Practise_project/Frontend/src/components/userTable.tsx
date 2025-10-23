import React, { useEffect, useState } from 'react';
import axios from 'axios';

interface User {
  id: number;
  name: string;
  age: number | null;
  gender: string | null;
}

const UserTable: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get<User[]>('http://localhost:3000/api/users'); // update if Serverless URL
        setUsers(res.data);
      } catch (err: any) {
        setError('Failed to fetch users');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) return <p>Loading users...</p>;
  if (error) return <p>{error}</p>;

  return (
    <table style={{ borderCollapse: 'collapse', width: '100%' }}>
      <thead>
        <tr>
          <th style={{ border: '1px solid #ddd', padding: '8px' }}>ID</th>
          <th style={{ border: '1px solid #ddd', padding: '8px' }}>Name</th>
          <th style={{ border: '1px solid #ddd', padding: '8px' }}>Age</th>
          <th style={{ border: '1px solid #ddd', padding: '8px' }}>Gender</th>
        </tr>
      </thead>
      <tbody>
        {users.map(user => (
          <tr key={user.id}>
            <td style={{ border: '1px solid #ddd', padding: '8px' }}>{user.id}</td>
            <td style={{ border: '1px solid #ddd', padding: '8px' }}>{user.name || '-'}</td>
            <td style={{ border: '1px solid #ddd', padding: '8px' }}>{user.age ?? '-'}</td>
            <td style={{ border: '1px solid #ddd', padding: '8px' }}>{user.gender || '-'}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default UserTable;
