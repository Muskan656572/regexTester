import React from 'react'
import {Copy, Play} from 'lucide-react'
import './ExampleCard.css'
function ExampleCard(props) {
  return (
    <div className="example-card">
      <props.example.icon size={32} className="example-icon" />
      <p className="example-type">{props.example.type}</p>
      <h3>{props.example.name}</h3>
      <p>{props.example.description}</p>

      <div className="example-rules">
        {props.example.pattern}
      </div>

      <button className="copy-button">
        <Copy size={20} className="button-icon" />
        <span className="button-text">Copy</span>
      </button>
      <button className="try-in-tester"
        >
        <Play size={20} className="button-icon" />
        <span className="button-text">Try in Tester</span>
      </button>

    </div>
  )
}

export default ExampleCard
