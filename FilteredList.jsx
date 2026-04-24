// FilteredList.jsx
// CW-05 | Module 4: Filtering and searching a list with combined state logic

import React, { Component } from 'react';

class FilteredList extends Component {
  constructor(props) {
    super(props);
    // State holds both filter controls — search text AND selected type
    this.state = {
      searchText: '',
      selectedType: 'All',
    };
  }

  // Update searchText state as user types
  handleSearchChange = (e) => {
    this.setState({ searchText: e.target.value });
  };

  // Update selectedType state when dropdown changes
  handleTypeChange = (e) => {
    this.setState({ selectedType: e.target.value });
  };

  // Reset both filters back to defaults
  clearFilters = () => {
    this.setState({ searchText: '', selectedType: 'All' });
  };

  // Derive the filtered list from props + current state (no extra state needed)
  getFilteredItems() {
    const { items } = this.props;
    const { searchText, selectedType } = this.state;

    return (items || []).filter((item) => {
      // Check if name includes the search text (case-insensitive)
      const matchesSearch = item.name
        .toLowerCase()
        .includes(searchText.toLowerCase());

      // Check if type matches selected dropdown value (or "All" passes everything)
      const matchesType =
        selectedType === 'All' || item.type === selectedType;

      // Item must pass BOTH checks
      return matchesSearch && matchesType;
    });
  }

  // Build unique type options from the items prop for the dropdown
  getTypeOptions() {
    const { items } = this.props;
    const types = [...new Set((items || []).map((item) => item.type))];
    return ['All', ...types.sort()];
  }

  render() {
    const { searchText, selectedType } = this.state;
    const { title } = this.props;
    const filteredItems = this.getFilteredItems();
    const typeOptions = this.getTypeOptions();
    const hasActiveFilter =
      searchText !== '' || selectedType !== 'All';

    return (
      <div className="fl-card">
        <h2 className="fl-heading">{title || 'Filtered List'}</h2>

        {/* Filter controls */}
        <div className="fl-controls">
          {/* Search input tied to searchText state */}
          <input
            className="fl-input"
            type="text"
            placeholder="Search by name…"
            value={searchText}
            onChange={this.handleSearchChange}
            aria-label="Search items"
          />

          {/* Dropdown tied to selectedType state */}
          <select
            className="fl-select"
            value={selectedType}
            onChange={this.handleTypeChange}
            aria-label="Filter by type"
          >
            {typeOptions.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>

          {/* Show clear button only when a filter is active */}
          {hasActiveFilter && (
            <button className="fl-clear-btn" onClick={this.clearFilters}>
              ✕ Clear
            </button>
          )}
        </div>

        {/* Result count */}
        <p className="fl-count">
          Showing <strong>{filteredItems.length}</strong> of{' '}
          <strong>{(this.props.items || []).length}</strong> items
        </p>

        {/* Filtered results list */}
        {filteredItems.length > 0 ? (
          <ul className="fl-ul">
            {filteredItems.map((item) => (
              <li key={item.id} className="fl-item">
                <span className="fl-item-name">{item.name}</span>
                <span
                  className={`fl-badge badge-${item.type.toLowerCase()}`}
                >
                  {item.type}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="fl-empty">
            No items match your current filters.{' '}
            <button className="fl-link-btn" onClick={this.clearFilters}>
              Clear filters
            </button>
          </p>
        )}
      </div>
    );
  }
}

export default FilteredList;
