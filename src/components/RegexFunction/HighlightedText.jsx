
import React from 'react';

function HighlightedText({ text, regexPattern, flags }) {
  if (!regexPattern || !text) {
    return <div className="highlighted-text">{text}</div>;
  }

  try {
    const safeFlags = flags.includes('g') ? flags : flags + 'g';
    const regex = new RegExp(regexPattern, safeFlags);
    const matches = [...text.matchAll(regex)];

    const parts = [];
    let lastIndex = 0;

    matches.forEach((match, index) => {
      const start = match.index;
      const end = start + match[0].length;

      if (start > lastIndex) {
        parts.push(text.slice(lastIndex, start));
      }

      parts.push(
        <mark key={index}>{match[0]}</mark>
      );

      lastIndex = end;
    });

    parts.push(text.slice(lastIndex));

    return <div className="highlighted-text">{parts}</div>;

  } catch {
    return <div className="highlighted-text">{text}</div>;
  }
}

export default HighlightedText;
