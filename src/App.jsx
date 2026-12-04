import React from 'react';
import { BepariProvider, useBepari } from './context/BepariContext';
import AppShell from './components/AppShell';
import ToastContainer from './components/ToastContainer';
import LoginView from './views/LoginView';
import BlueprintView from './views/BlueprintView';
import FarmerView from './views/FarmerView';
import BoothRepView from './views/BoothRepView';
import HeadRepView from './views/HeadRepView';
import BuyerView from './views/BuyerView';

function MainContent() {
  const { currentUser } = useBepari();

  if (!currentUser) {
    return (
      <>
        <LoginView />
        <ToastContainer />
      </>
    );
  }

  return (
    <>
      <AppShell>
        {currentUser.role === 'blueprint' && <BlueprintView />}
        {currentUser.role === 'farmer' && <FarmerView />}
        {currentUser.role === 'booth' && <BoothRepView />}
        {currentUser.role === 'head' && <HeadRepView />}
        {currentUser.role === 'buyer' && <BuyerView />}
      </AppShell>
      <ToastContainer />
    </>
  );
}

export default function App() {
  return (
    <BepariProvider>
      <MainContent />
    </BepariProvider>
  );
}
