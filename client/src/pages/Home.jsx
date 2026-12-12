import React from 'react'
import { useSelector } from 'react-redux'
import UserPage from './UserPage'
import Employerpage from './Employerpage'
const Home = () => {

  const user = useSelector((s) => s.auth.user)

  return (
    <div>
      <h1>hello {user.username}</h1>
      {
        user.role == 'employer' ? <Employerpage /> : <UserPage />
      }
    </div>
  )
}

export default Home
