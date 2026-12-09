import React from 'react'
import { Workflow, Trash2, Flag, FileText, Play, Copy, Save } from "lucide-react";

import './RegexTestPanel.css'
import HighlightedText from './HighlightedText'
function RegexTestPanel(props) {
  

  const handleCopy = async () => {
    await navigator.clipboard.writeText(props.regexPattern);
  
  }

  const toggleFlag= (flag) => {
          if ( props.selectedFlags.includes(flag)) {
            props.setSelectedFlags(props.selectedFlags.filter((item) => item !== flag));
          }
          else{
            props.setSelectedFlags([...props.selectedFlags, flag]);
          }
        };
  return (
        
        <div className="regex-tester">
            <div className="panel-heading">
                <div className="heading-title">
                    <Workflow size={20} />
                    <h3>Regular Expression</h3>
                </div>
    
                <button className="clear-btn"
                onClick={() => {
                  props.setRegexPattern('');
                  props.setTestString('');
                  props.setSelectedFlags([]);
                  props.setResults([]);
                  props.setError('');
                  props.setPatternName('');
                  props.setPatternDescription('');
                }}>
                    <Trash2 size={14} />
                    Clear
                </button>
            </div>
             {/* Regex Input */}
          <div className="pattern-input-wrapper">
            <input
              type="text"
              className="pattern-input"
              placeholder="Enter your regex pattern..."
              value={props.regexPattern}
              onChange={(e) => {props.setRegexPattern(e.target.value);
                props.setResults([]);
                props.setError('')
              }}
            />
            <button className="copy-regex-btn"
            onClick={handleCopy}>
              <Copy size={16} fill="white" />
            </button>
          </div>
          {/* Flags Section */}
          <div className="section-heading">
            <Flag size={18} />
            <h3>Flags</h3>
          </div>
    
          <div className="flags-container">
    
            <div className={`flag-item ${props.selectedFlags.includes('g') ? 'active' : ''}`}
            onClick={() => toggleFlag('g')}>
              <strong>g</strong>
              <span>Global</span>
            </div>
    
            <div className={`flag-item ${props.selectedFlags.includes('i') ? 'active' : ''}`}
            onClick={ () => toggleFlag('i')}>
              <strong>i</strong>
              <span>Case Insensitive</span>
            </div>
    
            <div className={`flag-item ${props.selectedFlags.includes('m') ? 'active' : ''}`}
            onClick={ () => toggleFlag('m')}>
              <strong>m</strong>
              <span>Multiline</span>
            </div>
    
            <div className={`flag-item ${props.selectedFlags.includes('s') ? 'active' : ''}`}
            onClick={ () => toggleFlag('s')}>
              <strong>s</strong>
              <span>Dot All</span>
            </div>
    
            <div className={`flag-item ${props.selectedFlags.includes('u') ? 'active' : ''}`}
            onClick={ () => toggleFlag('u')}>
              <strong>u</strong>
              <span>Unicode</span>
            </div>
    
            {/* <div className={`flag-item ${props.selectedFlags.includes('y') ? 'active' : ''}`}
            onClick={ () => toggleFlag('y')}>
              <strong>y</strong>
              <span>Sticky</span>
            </div> */}
    
          </div>
    
          {/* Test String Section */}
          <div className="section-heading">
            <FileText size={18} />
            <h3>Test String</h3>
          </div>
    
          <div className="text-highlight-wrapper">
            <HighlightedText
              text={props.testString}
              regexPattern={props.regexPattern}
              flags={props.selectedFlags}
            />

            <textarea
              className="test-string-input"
              placeholder="Enter text to test..."
              value={props.testString}
              onChange={(e) => {
                props.setTestString(e.target.value);
                props.setResults([]);
                props.setError('');
              }}
            />
          </div>

          {/* Save Pattern Details */}
          <div className="section-heading">
            <Save size={18} />
            <h3>Save Pattern Details</h3>
          </div>

          <div className="save-pattern-details">
            <input
              type="text"
              placeholder="Enter pattern name..."
              value={props.patternName}
              onChange={(e) => props.setPatternName(e.target.value)}
            />

            <textarea
              placeholder="Enter pattern description..."
              value={props.patternDescription}
              onChange={(e) => props.setPatternDescription(e.target.value)}
            />
          </div>
    
          {/* Test Button */}
          <button className="test-regex-btn"
          onClick={props.testRegex}>
            <Play size={16} fill="white" />
            Test Regex
          </button>

          <button className="save-pattern-btn" onClick={props.savePattern}>
            <Save size={16} />
            Save Pattern
          </button>
    
    
        </div>
  )
}

export default RegexTestPanel
