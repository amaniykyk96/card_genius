import './App.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import StartFlowPage from './pages/StartFlowPage';
import AddSpendsPage from './pages/AddSpendsPage';
import RecommendedCardsPage from './pages/RecommendedCardsPage';
import CardDetailsPage from './pages/CardDetailsPage';

const router = createBrowserRouter([
  { 
    path: "/", 
    element: <StartFlowPage /> 
  },
  {
    path: "/spends",
    element: <AddSpendsPage />
  },
  {
    path: "/cards",
    element: <RecommendedCardsPage />,
  },
  {
    path: "/cards/:id",
    element: <CardDetailsPage />
  },
  // {
  //   path: "*",
  //   element: <Navigate to="/" />
  // }
]);

function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
