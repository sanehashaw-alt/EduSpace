import { useState } from 'react'
import './Notes.css'

function Notes() {

  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [selectedNote, setSelectedNote] = useState(null)

  const notes = [

    {
      id: 1,
      title: 'Introduction to Python',
      subject: 'Python',
      topic: 'Python Basics',
      description: 'Learn Python fundamentals, features and applications.',
      content: 'Python is a high-level, interpreted programming language. It is widely used in web development, data science, artificial intelligence and automation.'
    },

    {
      id: 2,
      title: 'Python Variables and Data Types',
      subject: 'Python',
      topic: 'Python Basics',
      description: 'Understand variables, integers, strings and other data types.',
      content: 'Variables are names used to store data. Python supports data types such as int, float, str, bool, list, tuple, set and dictionary.'
    },

    {
      id: 3,
      title: 'Introduction to HTML',
      subject: 'HTML',
      topic: 'Web Development',
      description: 'Understand HTML structure and commonly used tags.',
      content: 'HTML stands for HyperText Markup Language. It is used to structure web pages using elements such as headings, paragraphs, images and links.'
    },

    {
      id: 4,
      title: 'CSS Fundamentals',
      subject: 'CSS',
      topic: 'Web Development',
      description: 'Learn selectors, properties, colours and layouts.',
      content: 'CSS stands for Cascading Style Sheets. It controls the appearance of HTML elements, including colours, fonts, spacing and layouts.'
    },

    {
      id: 5,
      title: 'Introduction to DBMS',
      subject: 'DBMS',
      topic: 'Database',
      description: 'Learn database concepts and database management systems.',
      content: 'DBMS stands for Database Management System. It is software used to store, retrieve, manage and organise data efficiently.'
    },

    {
      id: 6,
      title: 'SQL Basics',
      subject: 'DBMS',
      topic: 'Database',
      description: 'Understand SQL commands and database queries.',
      content: 'SQL stands for Structured Query Language. It is used to communicate with relational databases using commands such as SELECT, INSERT, UPDATE and DELETE.'
    }

  ]

  const filteredNotes = notes.filter(note => {

    const matchesSearch =
      note.title.toLowerCase().includes(search.toLowerCase())

    const matchesCategory =
      category === 'All' || note.subject === category

    return matchesSearch && matchesCategory

  })

  return (

    <div className="notes-page">

      <div className="notes-header">

        <p className="notes-tag">YOUR STUDY LIBRARY</p>

        <h1>Explore Study Notes</h1>

        <p>
          Access organised study materials and strengthen your knowledge.
        </p>

      </div>


      {/* Search */}

      <div className="notes-search">

        <input
          type="text"
          placeholder="Search notes or topics..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>


      {/* Subject Filters */}

      <div className="notes-filters">

        {['All', 'Python', 'HTML', 'CSS', 'DBMS'].map(item => (

          <button
            key={item}
            className={category === item ? 'active-note-filter' : ''}
            onClick={() => setCategory(item)}
          >

            {item}

          </button>

        ))}

      </div>


      {/* Notes Cards */}

      <div className="notes-grid">

        {filteredNotes.length > 0 ? (

          filteredNotes.map(note => (

            <div className="note-card" key={note.id}>

              <div className="note-icon">
                📚
              </div>

              <span className="note-subject">
                {note.subject}
              </span>

              <h3>{note.title}</h3>

              <p>{note.description}</p>

              <button
                className="read-note-btn"
                onClick={() => setSelectedNote(note)}
              >
                Read Notes →
              </button>

            </div>

          ))

        ) : (

          <h3 className="no-notes">
            No notes found!
          </h3>

        )}

      </div>


      {/* Notes Preview */}

      {selectedNote && (

        <div className="note-preview">

          <div className="note-preview-content">

            <button
              className="close-note"
              onClick={() => setSelectedNote(null)}
            >
              ✕
            </button>

            <span className="note-subject">
              {selectedNote.subject}
            </span>

            <h2>{selectedNote.title}</h2>

            <p>{selectedNote.content}</p>

          </div>

        </div>

      )}

    </div>

  )

}

export default Notes