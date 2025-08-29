import React from 'react';
import './App.css';
import Title from './components/Title';
import Subtitle from './components/Subtitle';

function App() {
  return (
    <div className="App">
      <Title />
      <Subtitle text="Meu Subtítulo" />
    </div>
  );
}

export default App;
