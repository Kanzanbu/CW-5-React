// App.js
// CW-05 | Module 5: Integration — App owns state and passes data/handlers as props

import React, { Component } from 'react';
import './App.css';
import HelloWorld from './HelloWorld';
import Counter from './Counter';
import List from './List';
import FilteredList from './FilteredList';


class App extends Component {
  constructor(props) {
    super(props);
    // App is the single source of truth for shared data
    this.state = {
      studentName: 'Student',
      status: 'Ready to learn React!',         // used by MessageDisplay (mini build)
      items: [
        { id: 1,  name: 'Apple',      type: 'Fruit'     },
        { id: 2,  name: 'Banana',     type: 'Fruit'     },
        { id: 3,  name: 'Carrot',     type: 'Vegetable' },
        { id: 4,  name: 'Broccoli',   type: 'Vegetable' },
        { id: 5,  name: 'Almond',     type: 'Nut'       },
        { id: 6,  name: 'Walnut',     type: 'Nut'       },
        { id: 7,  name: 'Avocado',    type: 'Fruit'     },
        { id: 8,  name: 'Spinach',    type: 'Vegetable' },
        { id: 9,  name: 'Cashew',     type: 'Nut'       },
        { id: 10, name: 'Mango',      type: 'Fruit'     },
      ],
    };
  }

  // Update status message — demonstrates parent state change
  updateStatus = () => {
    const messages = [
      'Virtual DOM only updates changed nodes!',
      'Props flow from parent to child.',
      'setState() triggers a re-render.',
      'Components keep UI modular and reusable.',
    ];
    const next = messages[Math.floor(Math.random() * messages.length)];
    this.setState({ status: next });
  };

  render() {
    const { studentName, status, items } = this.state;

    return (
      <div className="app-wrapper">

        {/* ── App Header ── */}
        <header className="app-header">
          <h1 className="app-title">CW-05 · React Fundamentals</h1>
          <p className="app-subtitle">
            Component Architecture · Virtual DOM · State &amp; Props
          </p>
        </header>

        <main className="app-main">

          {/* ── Module 1: HelloWorld ── */}
          <section className="module-section">
            <div className="section-label">Module 1 · HelloWorld + JSX</div>
            {/* name prop passed from App state */}
            <HelloWorld name={studentName} />
          </section>

          {/* ── Module 2: Counter ── */}
          <section className="module-section">
            <div className="section-label">Module 2 · Counter + State</div>
            {/* label prop customises the counter heading */}
            <Counter label="Interaction Counter" />
          </section>

          {/* ── Mini Build: MessageDisplay (DOM/Props Workshop task) ── */}
          <section className="module-section">
            <div className="section-label">Mini Build · MessageDisplay</div>
            <MessageDisplay message={status} />
            <button className="app-btn" onClick={this.updateStatus}>
              Update Message
            </button>
          </section>

          {/* ── Module 3: List ── */}
          <section className="module-section">
            <div className="section-label">Module 3 · List + Props + map()</div>
            {/* items array passed from App state as a prop */}
            <List items={items} title="Inventory List" />
          </section>

          {/* ── Module 4: FilteredList ── */}
          <section className="module-section">
            <div className="section-label">Module 4 · FilteredList + Search</div>
            {/* same items array, FilteredList manages its own filter state */}
            <FilteredList items={items} title="Search Inventory" />
          </section>

        </main>

        <footer className="app-footer">
          CW-05 · React Fundamentals · Built with React class components
        </footer>
      </div>
    );
  }
}

// ── MessageDisplay: child component for mini build ──
// Receives message as a read-only prop — does NOT own or mutate it
function MessageDisplay({ message }) {
  return (
    <div className="msg-display">
      <span className="msg-label">Current Status:</span>
      <span className="msg-text">{message}</span>
    </div>
  );
}

export default App;
