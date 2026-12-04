import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import {
  ForgotPasswordPage,
  ResetPasswordPage,
  SessionExpiredPage,
  SignInPage,
} from './pages/AuthPages.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import {
  BranchDetailsPage,
  BranchesPage,
  CreateBranchPage,
} from './pages/BranchPages.jsx';
import CentralKitchenPage from './pages/CentralKitchenPage.jsx';
import {
  AccountDetailsPage,
  CreateAccountPage,
  SystemAccountsPage,
} from './pages/AccountPages.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="/sign-in" element={<SignInPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />
      <Route path="/session-expired" element={<SessionExpiredPage />} />

      <Route path="/dashboard" element={<DashboardPage />} />

      <Route path="/branches" element={<BranchesPage />} />
      <Route path="/branches/create" element={<CreateBranchPage />} />
      <Route path="/branches/:id" element={<BranchDetailsPage />} />

      <Route path="/central-kitchen" element={<CentralKitchenPage />} />

      <Route path="/accounts" element={<SystemAccountsPage />} />
      <Route path="/accounts/create" element={<CreateAccountPage />} />
      <Route path="/accounts/:id" element={<AccountDetailsPage />} />

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
