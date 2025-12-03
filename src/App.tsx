import { Provider } from 'react-redux'
import { store } from './store'
import { useSelector } from 'react-redux'
import { selectIsAuthenticated } from './store/authSlice'
import Login from './modules/Auth/Login'
import Dashboard from './modules/Dashboard'

function Root() {
  const isAuthed = useSelector(selectIsAuthenticated)
  return isAuthed ? <Dashboard /> : <Login />
}

export default function App() {
  return (
    <Provider store={store}>
      <Root />
    </Provider>
  );
}
