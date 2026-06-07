import React, { createContext, useContext, useState, useEffect } from 'react'
import type { AccountType, User } from '@ecom-b2b/types'

interface AccountTypeContextType {
  accountType: AccountType
  user: User | null
  isB2B: boolean
  canSwitchToB2B: boolean
  switchToB2C: () => void
  switchToB2B: () => void
  setUser: (user: User | null) => void
  showB2BRegistration: () => void
}

const AccountTypeContext = createContext<AccountTypeContextType | undefined>(undefined)

export const AccountTypeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [accountType, setAccountType] = useState<AccountType>('B2C')
  const [user, setUser] = useState<User | null>(null)
  const [_showRegistrationModal, setShowRegistrationModal] = useState(false)

  // Check if user has B2B account
  const canSwitchToB2B = user?.accountType === 'B2B'
  const isB2B = accountType === 'B2B'

  // Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('user')
    const storedAccountType = localStorage.getItem('accountType')
    
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser)
      setUser(parsedUser)
      
      // If user has B2B account and last used B2B mode, restore it
      if (storedAccountType === 'B2B' && parsedUser.accountType === 'B2B') {
        setAccountType('B2B')
      }
    }
  }, [])

  const switchToB2C = () => {
    setAccountType('B2C')
    localStorage.setItem('accountType', 'B2C')
  }

  const switchToB2B = () => {
    if (canSwitchToB2B) {
      setAccountType('B2B')
      localStorage.setItem('accountType', 'B2B')
    } else {
      // Show B2B registration modal
      setShowRegistrationModal(true)
    }
  }

  const showB2BRegistration = () => {
    setShowRegistrationModal(true)
  }

  const handleSetUser = (newUser: User | null) => {
    setUser(newUser)
    if (newUser) {
      localStorage.setItem('user', JSON.stringify(newUser))
      // If new user has B2B account, keep current mode or switch to B2C
      if (newUser.accountType !== 'B2B') {
        setAccountType('B2C')
        localStorage.setItem('accountType', 'B2C')
      }
    } else {
      localStorage.removeItem('user')
      localStorage.removeItem('accountType')
      setAccountType('B2C')
    }
  }

  return (
    <AccountTypeContext.Provider
      value={{
        accountType,
        user,
        isB2B,
        canSwitchToB2B,
        switchToB2C,
        switchToB2B,
        setUser: handleSetUser,
        showB2BRegistration,
      }}
    >
      {children}
    </AccountTypeContext.Provider>
  )
}

export const useAccountType = () => {
  const context = useContext(AccountTypeContext)
  if (!context) {
    throw new Error('useAccountType must be used within AccountTypeProvider')
  }
  return context
}
