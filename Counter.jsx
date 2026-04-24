// Counter.jsx
// CW-05 | Module 2: State management with setState() and event handling

import React, { Component } from 'react';

class Counter extends Component {
  constructor(props) {
    super(props);
    // State: count is the single source of truth for this component
    this.state = {
      count: 0,
    };
  }

  // Increment count using setState (never mutate state directly)
  increment = () => {
    this.setState((prevState) => ({ count: prevState.count + 1 }));
  };

  // Decrement count, but do not go below 0
  decrement = () => {
    this.setState((prevState) => ({
      count: prevState.count > 0 ? prevState.count - 1 : 0,
    }));
  };

  // Reset count back to zero
  reset = () => {
    this.setState({ count: 0 });
  };

  render() {
    const { count } = this.state;

    // Determine label style based on value
    const countClass = count > 9 ? 'counter-value high' : 'counter-value';

    return (
      <div className="counter-card">
        <h2 className="counter-heading">
          {/* Props let parent label this counter */}
          {this.props.label || 'Counter'}
        </h2>

        {/* Display current count from state */}
        <p className={countClass}>{count}</p>

        <div className="counter-controls">
          <button className="btn btn-decrement" onClick={this.decrement}>
            − Decrement
          </button>
          <button className="btn btn-reset" onClick={this.reset}>
            Reset
          </button>
          <button className="btn btn-increment" onClick={this.increment}>
            + Increment
          </button>
        </div>

        {/* Conditional message based on state value */}
        {count === 0 && (
          <p className="counter-hint">Press Increment to start counting.</p>
        )}
        {count > 0 && count <= 9 && (
          <p className="counter-hint">
            Count is {count}. Keep going or reset.
          </p>
        )}
        {count > 9 && (
          <p className="counter-hint counter-hint--high">
            🔥 Count is above 9! Virtual DOM only updates the number node.
          </p>
        )}
      </div>
    );
  }
}

export default Counter;
