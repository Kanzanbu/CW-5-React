// HelloWorld.jsx
// CW-05 | Module 1: JSX basics and class component structure

import React, { Component } from 'react';

class HelloWorld extends Component {
  constructor(props) {
    super(props);
    // State holds the greeting text and whether the welcome note is visible
    this.state = {
      greeting: 'Hello, World!',
      showNote: false,
    };
  }

  // Toggle the welcome note visibility to demonstrate setState
  toggleNote = () => {
    this.setState((prevState) => ({ showNote: !prevState.showNote }));
  };

  render() {
    const { greeting, showNote } = this.state;

    return (
      <div className="hw-card">
        {/* JSX: render state value as heading */}
        <h1 className="hw-title">{greeting}</h1>

        {/* Props demo: name is passed in from App.js */}
        <p className="hw-subtitle">
          Welcome, <strong>{this.props.name || 'Student'}</strong>! You are
          viewing the HelloWorld component.
        </p>

        {/* Button triggers setState to toggle the note */}
        <button className="hw-btn" onClick={this.toggleNote}>
          {showNote ? 'Hide Note' : 'Show Note'}
        </button>

        {/* Conditional rendering using JSX expression */}
        {showNote && (
          <p className="hw-note">
            💡 This note appeared because <code>showNote</code> state is{' '}
            <code>true</code>. React re-rendered only this element.
          </p>
        )}
      </div>
    );
  }
}

export default HelloWorld;
