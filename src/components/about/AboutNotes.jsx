import React from 'react';
import './AboutNotes.css';

export default function AboutNotes({ notes }) {
  return (
    <div className="about-notes">
      {notes.map(note => (
        <section key={note.id} aria-labelledby={`about-${note.id}`}>
          <h2 id={`about-${note.id}`}>{note.title}</h2>
          {note.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        </section>
      ))}
    </div>
  );
}
