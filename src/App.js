import './App.css';

function App() {
  return (
    <div className="App">
      <div>
        <h1>FILSOC messenger test</h1>
      </div>
      <div>
        <input type="text" placeholder="Type here..." style={{ width: '300px', height: '40px', fontSize: '18px' }} />
      </div>
      <div>
        <button onClick={() => console.log('Clicked!')}>Click Me</button>
      </div>

    </div>

    
  );
}

export default App;
