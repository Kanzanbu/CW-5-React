// List.jsx
// CW-05 | Module 3: Rendering arrays with map() and receiving data via props

import React, { Component } from 'react';

// ListItem is a small child component — receives one item object as a prop
function ListItem({ item }) {
  return (
    <li className="list-item">
      <span className="list-item-name">{item.name}</span>
      <span className={`list-item-badge badge-${item.type.toLowerCase()}`}>
        {item.type}
      </span>
    </li>
  );
}

class List extends Component {
  render() {
    // items prop is passed from App.js (parent owns the data)
    const { items, title } = this.props;

    // Guard: render a message when the array is empty or missing
    if (!items || items.length === 0) {
      return (
        <div className="list-card">
          <h2 className="list-heading">{title || 'Item List'}</h2>
          <p className="list-empty">No items to display.</p>
        </div>
      );
    }

    return (
      <div className="list-card">
        <h2 className="list-heading">{title || 'Item List'}</h2>
        <p className="list-count">{items.length} item(s) found</p>

        {/* map() converts each data object into a ListItem component */}
        <ul className="list-ul">
          {items.map((item) => (
            // key prop is required when rendering lists — helps Virtual DOM diff
            <ListItem key={item.id} item={item} />
          ))}
        </ul>
      </div>
    );
  }
}

export default List;
