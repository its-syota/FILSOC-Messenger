import './App.css';
import { useEffect, useRef, useState } from 'react';


function App() {
    const [text, setText] = useState('');
  const textareaRef = useRef(null);

  useEffect(() => {
    const el = textareaRef.current;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight}px`;
  }, [text]);

  return (
    <div className="App">
      <div>
        <h1>FILSOC Alumni Messenger</h1>
      </div>
      <div>
        <textarea 
        ref={textareaRef}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type here..."/>
      </div>
      <div>
        <button onClick={() => console.log('Clicked!')}>Send</button>
      </div>

    </div>

    
  );
}

export default App;
