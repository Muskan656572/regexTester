import React from 'react'
import {Info, CheckCircle, Code2, Search} from 'lucide-react'
import './ExamplesHeader.css'
function ExamplesHeader() {
  return (
    <section className="examples-hero">

      {/* Left Content */}
      <div className="examples-hero-content">

        <div className="examples-badge">
          <Code2 size={16} />
          <span>Regex Examples Library</span>
        </div>

        <h1>
          Explore Regex <span>Examples</span>
        </h1>

        <p className="examples-description">
          Discover useful regular expression patterns for everyday 
          development tasks. Learn, explore and test regex with ease.
        </p>

        <div className="examples-highlights">
          <div>
            <CheckCircle size={21} />
            <span>Ready-to-use Regex Patterns</span>
          </div>

          <div>
            <CheckCircle size={21} />
            <span>Easy-to-understand Examples</span>
          </div>

          <div>
            <CheckCircle size={21} />
            <span>Test Patterns Instantly</span>
          </div>
        </div>

      </div>

      {/* Right Illustration */}
      <div className="about-hero-visual">

        <div className="visual-glow"></div>

        <div className="code-window">
          <div className="window-dots">
            <span></span>
            <span></span>
            <span></span>
          </div>
          
          
        <span className="regex-pattern">REGEX PATTERN</span>
        <Code2 size={35} className="code-icon" />

        <div className="regex-code">
            /[a-z]+$/g
        </div>

        <span className="matched-result">MATCHED RESULT</span>
        <div className="matched-text1">
            <span className="text1">developer</span>
            <CheckCircle size={20} className="check-icon" />
        </div>
        <div className="matched-text2">
            <span className="text2">regex</span>
            <CheckCircle size={20} className="check-icon" />
        </div>
      </div>

        <div className="search-icon">
          <Search size={65} />
        </div>

        <div className="floating-code">
          {"{ }"}
        </div>

      </div>

    </section>
  )
}

export default ExamplesHeader
