import { useState } from 'react'
import UserList from './components/UserList'
import TodoList from './components/TodoList'
import ProductCard from './components/ProductCard'
import { ThemeProvider } from './context/ThemeContext'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState<'users' | 'todos' | 'products'>('users')

  return (
    <ThemeProvider>
      <div className="app-container">
        <header style={{ padding: '20px', backgroundColor: '#fff', marginBottom: '20px', borderRadius: '8px' }}>
          <h1>Evolving Frontend App</h1>
          <nav style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
            <button 
              onClick={() => setActiveTab('users')}
              style={{ 
                padding: '8px 16px', 
                border: '1px solid #ddd', 
                borderRadius: '4px',
                cursor: 'pointer',
                backgroundColor: activeTab === 'users' ? '#007bff' : '#fff',
                color: activeTab === 'users' ? '#fff' : '#333'
              }}
            >
              Users
            </button>
            <button 
              onClick={() => setActiveTab('todos')}
              style={{ 
                padding: '8px 16px', 
                border: '1px solid #ddd', 
                borderRadius: '4px',
                cursor: 'pointer',
                backgroundColor: activeTab === 'todos' ? '#007bff' : '#fff',
                color: activeTab === 'todos' ? '#fff' : '#333'
              }}
            >
              Todos
            </button>
            <button 
              onClick={() => setActiveTab('products')}
              style={{ 
                padding: '8px 16px', 
                border: '1px solid #ddd', 
                borderRadius: '4px',
                cursor: 'pointer',
                backgroundColor: activeTab === 'products' ? '#007bff' : '#fff',
                color: activeTab === 'products' ? '#fff' : '#333'
              }}
            >
              Products
            </button>
          </nav>
        </header>
        
        <main>
          {activeTab === 'users' && <UserList />}
          {activeTab === 'todos' && <TodoList />}
          {activeTab === 'products' && <ProductCard />}
        </main>
      </div>
    </ThemeProvider>
  )
}

export default App
