import React, { useState } from 'react'
import PostingPets from './PostingPets'
import AdoptingRequests from './AdoptingRequests'
import AdoptedHistory from './AdoptedHistory'
import ApprovedRequests from './ApprovedRequests'
import Dashboard from './Dashboard'
import logo from '../NavBar/images/logo.png'

const AdminScreen = () => {
  const [screen, setScreen] = useState('dashboard')

  return (
    <div className='admin-screen-container'>
      <div className='admin-screen-left'>
        <div className="admin-side-logo">
          <img src={logo} alt="PawFinds logo" />
          <span>PawFinds</span>
        </div>
        <p onClick={() => setScreen('dashboard')}>Dashboard</p>
        <p onClick={() => setScreen('postingPet')}>Post Pet Requests</p>
        <p onClick={() => setScreen('approvedRequests')}>Approved Pets</p>
        <p onClick={() => setScreen('adoptingPet')}>Adoption Requests</p>
        <p onClick={() => setScreen('adoptedHistory')}>Adopted History</p>
      </div>
      <div className='admin-screen-right'>
        {screen === 'dashboard' && <Dashboard />}
        {screen === 'postingPet' && <PostingPets />}
        {screen === 'approvedRequests' && <ApprovedRequests />}
        {screen === 'adoptingPet' && <AdoptingRequests />}
        {screen === 'adoptedHistory' && <AdoptedHistory />}
      </div>
    </div>
  )
}

export default AdminScreen
