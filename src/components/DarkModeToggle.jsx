import React from 'react'

//receives darkMode and setDarkMode as props from App.jsx to manage the dark mode state
const DarkModeToggle = ({ darkMode, setDarkMode }) => {
  // TODO: Implement dark mode toggle logic changing mode as per the current state
  function toggleDarkMode() {
    setDarkMode(!darkMode)
  } 

  console.log('Dark mode is:', darkMode)

  return (
    <button onClick={toggleDarkMode}>
      Toggle {darkMode ? 'Light Mode' : 'Dark Mode'}
    </button>
  )
}

export default DarkModeToggle
