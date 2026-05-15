import React from 'react';
import { AppLayout } from './components/layout/AppLayout';
import { Banking } from './pages/Banking';

export default function App() {
  return (
    <AppLayout>
      <Banking />
    </AppLayout>
  );
}
