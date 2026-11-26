import { Routes, Route } from 'react-router-dom';
import SiteLayout from './components/SiteLayout.jsx';
import Home from './pages/Home.jsx'; 
import Products from './pages/products.jsx'; // Lowercase 'p' to match your file tree
import Works from './pages/Works.jsx';
import WorkDetail from './pages/WorkDetail.jsx';
import NotFound from './pages/NotFound.jsx';
import AdminLogin from './pages/admin/AdminLogin.jsx';
import AdminGuard from './pages/admin/AdminGuard.jsx';
import Dashboard from './pages/admin/Dashboard.jsx';
import WorkForm from './pages/admin/WorkForm.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<Home />} />
        <Route path="products" element={<Products />} /> 
        <Route path="work" element={<Works />} />
        <Route path="work/:id" element={<WorkDetail />} />
        <Route path="*" element={<NotFound />} />
      </Route>
      <Route path="admin/login" element={<AdminLogin />} />
      <Route path="admin" element={<AdminGuard />}>
        <Route index element={<Dashboard />} />
        <Route path="works/new" element={<WorkForm />} />
        <Route path="works/:id/edit" element={<WorkForm />} />
      </Route>
    </Routes>
  );
}