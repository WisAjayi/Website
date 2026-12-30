import React, { useState } from 'react';
import Footer from './Footer';
import Navbar from './Navbar';
import { DarkModeProvider } from './DarkModeContext';
import './css/ReadingList.css';

// Add books here. "status" is shown as a label next to each year's heading.
const readingList = {
  2026: {
    status: 'Read',
    books: [
      { title: 'Animal Farm', author: 'George Orwell' },
      { title: 'Starry Messenger', author: 'Neil deGrasse Tyson' },
      { title: 'The Art of War', author: 'Sun Tzu' },
      { title: 'The Fifth Season', author: 'N.K. Jemisin' },
      { title: 'Meditations', author: 'Marcus Aurelius' },
      { title: 'The Intelligent Investor', author: 'Benjamin Graham' },
      { title: 'Night Sky with Exit Wounds', author: 'Ocean Vuong' },
      { title: 'The Eye of the Earth', author: 'Niyi Osundare' },
      { title: 'She and Her Cat', author: 'Makoto Shinkai' },
      { title: 'Deep Blue', author: 'Randy Wayne' },
      { title: 'Rabid', author: 'Bill Wasik' },
      { title: 'Beyond Stoicism', author: 'Gregory Lopez' },
      { title: 'The Divine Comedy', author: 'Dante Alighieri' },
      { title: 'The Communist Manifesto', author: 'Karl Marx and Friedrich Engels' },
      { title: 'Capital', author: 'Karl Marx' },
      { title: 'Tap Dancing to Work', author: 'Carol J. Loomis' },
    ],
  },
  2027: {
    status: 'Up next',
    books: [],
  },
};

const years = Object.keys(readingList);

function ReadingListContent() {
  const [year, setYear] = useState(years[0]);
  const { status, books } = readingList[year];

  return (
    <main className="reading-container">
      <h1 className="reading-title">Reading List</h1>

      <div className="reading-tabs" role="tablist">
        {years.map((y) => (
          <button
            key={y}
            role="tab"
            aria-selected={y === year}
            className={`reading-tab ${y === year ? 'active' : ''}`}
            onClick={() => setYear(y)}
          >
            {y}
          </button>
        ))}
      </div>

      <p className="reading-meta">
        {status} · {books.length} {books.length === 1 ? 'book' : 'books'}
      </p>

      {books.length > 0 ? (
        <ol className="reading-books">
          {books.map((book) => (
            <li key={book.title} className="reading-book">
              <span className="book-title">{book.title}</span>
              <span className="book-author">{book.author}</span>
            </li>
          ))}
        </ol>
      ) : (
        <p className="reading-empty">The {year} list is still being put together. Check back soon.</p>
      )}
    </main>
  );
}

function ReadingList() {
  return (
    <DarkModeProvider>
      <div>
        <Navbar />
        <ReadingListContent />
        <Footer />
      </div>
    </DarkModeProvider>
  );
}

export default ReadingList;
