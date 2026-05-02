import AppRoutes from './routes';
import { useInitAuth } from './hooks/useInitAuth';

function App() {
  useInitAuth();

  return (
    <AppRoutes />
  );
}

export default App;
