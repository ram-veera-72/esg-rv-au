import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

interface RegisterProps {
  setToken: (token: string) => void;
}

const Register: React.FC<RegisterProps> = ({ setToken }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });

  const { username, password } = formData;

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const res = await axios.post('/api/auth/register', formData);
      setToken(res.data.token);
      navigate('/');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-background-dark">
      <form onSubmit={onSubmit} className="p-8 bg-[#112217] rounded-lg shadow-lg w-96">
        <h2 className="text-2xl font-bold text-white mb-8">Register</h2>
        <div className="mb-4">
          <label className="block text-white mb-2" htmlFor="username">
            Username
          </label>
          <input
            className="w-full p-2 rounded bg-[#193322] text-white border border-[#326744] focus:outline-none focus:border-primary"
            type="text"
            name="username"
            id="username"
            value={username}
            onChange={onChange}
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-white mb-2" htmlFor="password">
            Password
          </label>
          <input
            className="w-full p-2 rounded bg-[#193322] text-white border border-[#326744] focus:outline-none focus:border-primary"
            type="password"
            name="password"
            id="password"
            value={password}
            onChange={onChange}
            required
          />
        </div>
        <button
          type="submit"
          className="w-full p-2 mt-4 bg-primary text-[#112217] rounded font-bold hover:bg-primary/90"
        >
          Register
        </button>
      </form>
    </div>
  );
};

export default Register;
