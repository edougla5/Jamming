import logo from './logo.svg';
import './App.css';
import SearchBar from './SearchBar'
import SearchResults from './SearchResults'
import { useState } from 'react'
function App() {
  const [data, setData] = useState([]);
  const handleData = (newData) => {
    setData(newData);
  }
  return (
    <div className="App">
      <header className="App-header">
        <SearchBar onDataChange={handleData}/>
        <SearchResults data={data}/>
        {/* <img src={logo} className="App-logo" alt="logo" /> */}
        {/* <p>
          Edit <code>src/App.js</code> and save to reload.
        </p> */}
      </header>
    </div>
  );
}

export default App;
