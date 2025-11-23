import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import Categories from './pages/Categories';
import Habits from './pages/Habits';
import Checkins from './pages/Checkins';
import AddHabit from './pages/AddHabit';
import AddCategory from './pages/AddCategory';
import AddCheckin from './pages/AddCheckin';
import EditHabit from './pages/EditHabit';
import EditCategory from './pages/EditCategory';
import EditCheckin from './pages/EditCheckin';
import ProgressInsights from './pages/ProgressInsights';
import ViewAnalytics from './pages/ViewAnalytics';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  const handleLoginSuccess = () => {
    window.location.href = '/dashboard';
  };

  return (
    <Routes>
      <Route path="/" element={<Landing onLogin={() => (window.location.href = '/login')} />} />
      <Route path="/login" element={<Login onLogin={handleLoginSuccess} />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/categories/add" element={<AddCategory />} />
        <Route path="/habits" element={<Habits />} />
        <Route path="/checkins" element={<Checkins />} />
        <Route path="/add-habit" element={<AddHabit />} />
        <Route path="/add-checkin" element={<AddCheckin />} />
        <Route path="/edit-habit" element={<EditHabit />} />
        <Route path="/edit-category" element={<EditCategory />} />
        <Route path="/edit-checkin/:id" element={<EditCheckin />} />

        {/* New Routes */}
        <Route path="/progress-insights" element={<ProgressInsights />} />
        <Route path="/view-analytics" element={<ViewAnalytics />} />
      </Route>

      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default App;
