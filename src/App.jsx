import React, { Suspense } from 'react';
import './App.css';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';

const Page = React.lazy(() => import('./pages/Portfolio'));
const Error = React.lazy(() => import('./pages/Error'));
const Dinorun = React.lazy(() => import('./pages/games/Dinorun'));
const EscapeExtinction = React.lazy(() => import('./pages/games/EscapeExtinction'));
const BlockStack = React.lazy(() => import('./pages/games/BlockStack'));
const DragonMathBattle = React.lazy(() => import('./pages/games/DragonMathBattle'));

function App() {
  return (<>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Suspense fallback={
        <div className="loading-container">
          <span>Loading...</span>
        </div>
      }>
        <Routes>
          <Route path="/" element={<Page />} />
          <Route path="/games/dinorun" element={<Dinorun />} />
          <Route path="/games/escapeextinction" element={<EscapeExtinction />} />
          <Route path="/games/blockstack" element={<BlockStack />} />
          <Route path="/games/dragonmathbattle" element={<DragonMathBattle />} />
          <Route path="/error" element={<Error />} />
          <Route path="*" element={<Navigate to="/error" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  </>);
}

export default App;
