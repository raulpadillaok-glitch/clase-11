import { useState } from 'react'; 
import { Entity, Scene } from 'aframe-react';
import './App.css';
import HelloName from './components/HelloName';

function App() {
 
  const [skyImage, setSkyImage] = useState('/tomas-cocacola-4AxeQEi0gQc-unsplash.jpg');
  

  const [boxColor, setBoxColor] = useState('red');

  
  const handleClick = () => {
   
    setSkyImage('/bryan-goff-IuyhXAia8EA-unsplash.jpg');

    
    setBoxColor('blue');
  };

  return (
    <>
      <Scene>
        
        <Entity
          primitive="a-sky"
          src={skyImage}
          rotation="0 -90 0"
        />

        <Entity primitive="a-camera" rotation="0 1.6 0">
          
          <Entity primitive="a-cursor" />
        </Entity>
        
        
        <Entity
          primitive="a-box"
          position="0 1 -3" 
          color={boxColor} 
          events={{ 
            click: handleClick
          }}
        />
        
        <HelloName name=' by +kira+'></HelloName>
      </Scene>
    </>
  );
}

export default App;