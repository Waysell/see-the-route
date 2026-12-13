import { Route, Routes } from 'react-router-dom';
import { PlacesListPage } from './pages/PlacesListPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<PlacesListPage />} />
    </Routes>
  );
}

export default App;