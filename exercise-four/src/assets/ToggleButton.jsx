import React, { useState } from 'react';

function ToggleButton() {

  const [isOn, setIsOn] = useState(false);

  const handleToggle = () => {
    setIsOn((prevState) => !prevState);
  };

  return (
    <div>
 
      <p>The Button Is {isOn ? 'ON' : 'OFF'}</p>

      <button onClick={handleToggle}>
        {isOn ? 'Turn OFF' : 'Turn ON'}
      </button>
    </div>
  );
}

export default ToggleButton;