import React from "react";

const HeavyList2: React.FC = () => {
  return (
    <div>
      <h3>Heavy List 2</h3>
      <p>This is the Heavy List component loaded lazily.</p>
      <ul>
        <li>Item 1</li>
        <li>Item 2</li>
        <li>Item 3</li>
      </ul>
    </div>
  );
};

export default HeavyList2;
