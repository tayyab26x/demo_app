import './App.css';
import React from 'react';
import Header from './components/Head/Head';
import { Route, Routes } from 'react-router-dom';
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import NotFound from './components/Head/NotFound';

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" Component={Home} />
        <Route path="/about" Component={About} />
        <Route path="/contact" Component={Contact} />
        <Route path={"*"} Component={NotFound}/>
      </Routes>
    </>
  );
}

export default App;
