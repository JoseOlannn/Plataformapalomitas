import React from 'react';
import AppShell from './components/layout/AppShell';
import { ToastContainer } from 'react-toastify';

function App() {
  return (
    <>
      <AppShell />
      <ToastContainer position="bottom-right" />
    </>
  );
}

export default App;
