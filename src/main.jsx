import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import {PageinationContextProvider} from './context/PageinationContextProvider'
import { DarkContextProvider } from './context/DarkModeContextProvider.jsx'
import { Provider } from 'react-redux'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <DarkContextProvider>
      <PageinationContextProvider>
        {/* <Provider store={store}> */}
          <App />
        {/* </Provider> */}
      </PageinationContextProvider>
    </DarkContextProvider>
  </BrowserRouter>,
)
