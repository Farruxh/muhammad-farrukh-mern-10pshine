import { Outlet } from 'react-router-dom'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'


function App({ showHeader = true, showFooter = true }) {
  const path = window.location.pathname
  return (
    // <>
    //   { path !== "/login" && path !=="/signup" && path !== "/reset-password" && < Header />}


    //   <Outlet />

    //   <Footer />
    // </>
    <div className="flex flex-col min-h-screen">
      {path !== "/login" && path !== "/signup" && path !== "/reset-password" && <Header />}

      <main className="flex-grow">
        <Outlet />
      </main>

      <Footer />
    </div>

  )
}

export default App
