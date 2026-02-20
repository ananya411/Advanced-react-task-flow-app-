import React from 'react'
import Animate from './components/Animate.jsx'
import Notifications from './components/Notifications.jsx'
import Header from './components/Header.jsx'
import StatsGrid from './components/StatsGrid.jsx'
import Input from './components/Input.jsx'
import TodoList from './components/TodoList.jsx'
import ClearButton from './components/ClearButton.jsx'








const App = () => {
  return (
    <>
      <div className="min-h-screen bg-gradient-to-br 
from-indigo-950 via-purple-950 to-pink-950 
p-3 sm:p-6 relative overflow-hidden">

        <Animate />

        <Notifications />

        <div className= "max-w-3xl mx-auto relative z-10">
          <Header />
          <StatsGrid />
          <Input />
          <TodoList />
          <ClearButton />
        </div>

      </div>
    </>
  )
}

export default App
