import React from 'react';
import { Routes, Route } from 'react-router-dom';
import HomePage from '../pages/Home';
import { CountryPage } from '../pages/Country';
import NotFound from '../pages/NotFound';

function Router() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/country/:name" element={<CountryPage />} />
      <Route path="/*" element={<NotFound />} />
    </Routes>
  );
}

export default Router;
