import { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
// import { toast } from 'react-hot-toast';
 
const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState({
    id: '124',
    name,
    email:'abc@gmail.com',
    avatar: 'https://i.pravatar.cc/150?img=5',
    role: 'employee'
  });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
 
  useEffect(() => {
    // Check for user in localStorage on initial load
    const storedUser = localStorage.getItem('learnhub_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);
 
  const login = async (email, password) => {
    //In a real app, you would call your API here
    const mockUser = {
      id: '123',
      name: 'John Doe',
      email: 'jhjkhj.com',
      avatar: 'https://i.pravatar.cc/150?img=3',
      role: 'employee'
    };
   
    setUser(mockUser);
    localStorage.setItem('learnhub_user', JSON.stringify(mockUser));
    return mockUser;
  };
 
  const register = async (name, email, password) => {
    // In a real app, you would call your API here
    const mockUser = {
      id: '124',
      name,
      email:'abc@gmail.com',
      avatar: 'https://i.pravatar.cc/150?img=5',
      role: 'employee'
    };
   
    setUser(mockUser);
    localStorage.setItem('learnhub_user', JSON.stringify(mockUser));
    return mockUser;
  };
 
  const logout = () => {
    setUser(null);
    localStorage.removeItem('learnhub_user');
    // toast.success('Logged out successfully!');
    navigate('/');
  };
 
  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}
 
export function useAuth() {
  return useContext(AuthContext);
}