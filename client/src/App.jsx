import { Suspense, lazy } from 'react';
import { Toaster } from 'react-hot-toast';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import AuthLayout from './layouts/AuthLayout';
import AdminRoute from './routes/AdminRoute';
import DashboardLayout from './layouts/DashboardLayout';
const AccessDenied = lazy(() => import('./pages/AccessDenied'));
const Companies = lazy(() => import('./pages/Companies'));
const Customers = lazy(() => import('./pages/Customers'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Invoices = lazy(() => import('./pages/Invoices'));
const Landing = lazy(() => import('./pages/Landing'));
const Leads = lazy(() => import('./pages/Leads'));
const Login = lazy(() => import('./pages/Login'));
const NotFound = lazy(() => import('./pages/NotFound'));
const Orders = lazy(() => import('./pages/Orders'));
const Payments = lazy(() => import('./pages/Payments'));
const Products = lazy(() => import('./pages/Products'));
const Reports = lazy(() => import('./pages/Reports'));
const Tasks = lazy(() => import('./pages/Tasks'));
const UsersPage = lazy(() => import('./pages/Users'));
import ProtectedRoute from './routes/ProtectedRoute';

function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" />
      <Suspense fallback={<div className="flex min-h-screen items-center justify-center text-sm text-crm-muted">Loading…</div>}>
      <Routes>
        <Route element={<Landing />} path="/" />

        <Route element={<AuthLayout />}>
          <Route element={<Login />} path="/login" />
          <Route element={<Navigate to="/login" replace />} path="/register" />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route element={<DashboardLayout />}>
            <Route element={<Dashboard />} path="/dashboard" />
            <Route element={<Customers />} path="/customers" />
            <Route element={<Companies />} path="/companies" />
            <Route element={<Leads />} path="/leads" />
            <Route element={<Products />} path="/products" />
            <Route element={<Orders />} path="/orders" />
            <Route element={<Invoices />} path="/invoices" />
            <Route element={<Payments />} path="/payments" />
            <Route element={<Tasks />} path="/tasks" />
            <Route element={<Reports />} path="/reports" />
            <Route element={<AccessDenied />} path="/access-denied" />
            <Route element={<AdminRoute />}>
              <Route element={<UsersPage />} path="/users" />
            </Route>
          </Route>
        </Route>

        <Route element={<NotFound />} path="*" />
      </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
