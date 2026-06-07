import { BrowserRouter as Router } from 'react-router-dom'
import { AccountTypeProvider } from './context/AccountTypeContext'
import AppRoutes from './routes/AppRoutes'

function App() {
  return (
    <Router basename="/b2b">
      <AccountTypeProvider>
        <AppRoutes />
      </AccountTypeProvider>
    </Router>
  )
}

export default App
