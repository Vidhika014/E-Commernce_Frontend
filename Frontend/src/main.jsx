import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import   {BrowserRouter} from 'react-router-dom'
import { store } from './store/store.jsx'
import { Provider } from 'react-redux'
createRoot(document.getElementById('root')).render(
       <Provider store={store}>{/*store can  also be configured outside  in this way store is added to the app*/}

   <BrowserRouter>
    <App />
  
    </BrowserRouter>
      </Provider>
    

)
