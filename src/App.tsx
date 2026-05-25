/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import CarsPage from './pages/CarsPage';
import ReservedPage from './pages/ReservedPage';
import BookingPage from './pages/BookingPage';

export default function App() {
  return (
    <BrowserRouter>
      <main className="min-h-screen bg-[#080808] text-[var(--color-text-primary)] font-sans antialiased selection:bg-[var(--color-accent)] selection:text-black relative">
        <div className="relative z-10 w-full">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/cars" element={<CarsPage />} />
            <Route path="/reserved" element={<ReservedPage />} />
            <Route path="/booking" element={<BookingPage />} />
          </Routes>
        </div>
      </main>
    </BrowserRouter>
  );
}

