import React, { useState } from 'react'
import { NavLink } from 'react-router-dom';
import Profile from '../pages/Profile';

function Header() {

  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div style={styles.header}> 

        {/* Left Logo */}
        <img 
          src="https://cdn.dribbble.com/userupload/17039932/file/original-983633d1f6de58f5d871f174ff34f057.jpg?format=webp&resize=400x300&vertical=center" 
          alt="logo" 
          style={{width:40, height:40}}  
        />

        {/* Navigation */}
        <NavLink 
          to="/home"  
          style={({ isActive }) => 
            isActive ? {...styles.h1, ...styles.active} : styles.h1
          }
        >
          Home
        </NavLink>

        <NavLink 
          to="/"  
          style={({ isActive }) => 
            isActive ? {...styles.h1 , ...styles.active}: styles.h1
          }
        >
          10 Minutes
        </NavLink>

        <NavLink 
          to="/"  
          style={({ isActive }) => 
            isActive ? {...styles.h1 , ...styles.active}: styles.h1
          }
        >
          Grocery
        </NavLink>

        <NavLink 
          to="/products"  
          style={({ isActive }) => 
            isActive ? {...styles.h1 , ...styles.active}: styles.h1
          }
        >
          Products
        </NavLink>

        <NavLink 
          to="/about"  
          style={({ isActive }) => 
            isActive ? {...styles.h1 , ...styles.active}: styles.h1
          }
        >
          AboutUs
        </NavLink>

        {/* Profile Icon */}
        <img 
          src="https://cdn-icons-png.flaticon.com/512/8847/8847419.png" 
          alt='profile' 
          style={{width:40, height:40, cursor:"pointer"}} 
          onClick={() => setIsOpen(true)}   // ✅ OPEN SIDEBAR
        />
      </div>

      {/* Sidebar */}
     {isOpen && <Profile isOpen={isOpen} onClose={() => setIsOpen(false)} />}
    </>
  )
}

export default Header

const styles = {
  header: {
    display:'flex',
    alignItems:'center',
    justifyContent:'space-between',
    padding:15,
    backgroundColor:'#222',
    height:'60px',
  },
  h1: {
    color:'white',
    fontSize:18,
    fontWeight:'bold',
    margin:20,
    cursor:'pointer',
    textDecoration:'none'
  },
  active: {
    color:'yellow',
  }
}