import React from 'react'
import type { Extensions } from '../App'



const Card = (prop: Extensions) => {
  return (
    <div className="card">
      <div className="card-body">
        <img src={prop.logo} alt={prop.name} className="card-logo" />
        <div className="card-info">
          <h2>{prop.name}</h2>
          <p>{prop.description}</p>
        </div>
      </div>
      <div className="card-footer">
        <button className="remove-btn" onClick={() => console.log("Removed")}>
          Remove
        </button>
        <label className="switch">
          <input type="checkbox" defaultChecked={prop.isActive} />
          <span className="slider" />
        </label>
      </div>
    </div>
  );
};
export default Card