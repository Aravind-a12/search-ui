import React, { useState, useEffect, useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch, faTimes, faClock, faFire, faArrowRight, faBook, faCode, faPaintBrush } from '@fortawesome/free-solid-svg-icons';
import searchData from '../data/searchData.json';
import './SearchBox.css';

const SearchBox = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [query, setQuery] = useState('');
  const [filteredResults, setFilteredResults] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [recentSearches, setRecentSearches] = useState([]);
  
  const searchRef = useRef(null);
  const inputRef = useRef(null);

  // Load recent searches from localStorage on component mount
  useEffect(() => {
    const saved = localStorage.getItem('recentSearches');
    if (saved) {
      setRecentSearches(JSON.parse(saved));
    }
  }, []);

  // Filter search results based on query
  useEffect(() => {
    if (query.trim() === '') {
      setFilteredResults([]);
      return;
    }

    const filtered = searchData.filter(item =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.description.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase())
    ).sort((a, b) => b.popularity - a.popularity);

    setFilteredResults(filtered);
  }, [query]);

  // Handle input focus
  const handleFocus = () => {
    setIsExpanded(true);
    setShowSuggestions(true);
  };

  // Handle input blur with delay to allow clicking on suggestions
  const handleBlur = () => {
    setTimeout(() => {
      setIsExpanded(false);
      setShowSuggestions(false);
      setSelectedIndex(-1);
    }, 200);
  };

  // Handle input change
  const handleInputChange = (e) => {
    setQuery(e.target.value);
    setSelectedIndex(-1);
  };

  // Handle suggestion click
  const handleSuggestionClick = (item) => {
    setQuery(item.title);
    setShowSuggestions(false);
    addToRecentSearches(item.title);
  };

  // Add to recent searches
  const addToRecentSearches = (searchTerm) => {
    const updated = [searchTerm, ...recentSearches.filter(item => item !== searchTerm)].slice(0, 5);
    setRecentSearches(updated);
    localStorage.setItem('recentSearches', JSON.stringify(updated));
  };

  // Handle keyboard navigation
  const handleKeyDown = (e) => {
    if (!showSuggestions) return;

    const totalItems = filteredResults.length + recentSearches.length;
    
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev => (prev + 1) % totalItems);
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => prev <= 0 ? totalItems - 1 : prev - 1);
        break;
      case 'Enter':
        e.preventDefault();
        if (selectedIndex >= 0 && selectedIndex < filteredResults.length) {
          handleSuggestionClick(filteredResults[selectedIndex]);
        } else if (selectedIndex >= filteredResults.length) {
          const recentIndex = selectedIndex - filteredResults.length;
          setQuery(recentSearches[recentIndex]);
          addToRecentSearches(recentSearches[recentIndex]);
        }
        break;
      case 'Escape':
        setShowSuggestions(false);
        setSelectedIndex(-1);
        break;
      default:
        break;
    }
  };

  // Clear search
  const clearSearch = () => {
    setQuery('');
    setShowSuggestions(false);
    setSelectedIndex(-1);
    inputRef.current?.focus();
  };

  // Get icon for category
  const getCategoryIcon = (category) => {
    const iconMap = {
      'Tutorial': faCode,
      'Guide': faBook,
      'Course': faBook,
      'Design': faPaintBrush,
      'default': faSearch
    };
    return iconMap[category] || iconMap.default;
  };

  return (
    <div className="search-container" ref={searchRef}>
      <div className={`search-box ${isExpanded ? 'expanded' : ''}`}>
        <div className="search-input-container">
          <FontAwesomeIcon icon={faSearch} className="search-icon" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search for tutorials, guides, and more..."
            value={query}
            onChange={handleInputChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onKeyDown={handleKeyDown}
            className="search-input"
          />
          {query && (
            <button onClick={clearSearch} className="clear-button">
              <FontAwesomeIcon icon={faTimes} />
            </button>
          )}
        </div>
        
        {showSuggestions && (
          <div className="suggestions-dropdown">
            {query === '' && recentSearches.length > 0 && (
              <div className="suggestions-section">
                <div className="section-header">
                  <FontAwesomeIcon icon={faClock} className="section-icon" />
                  <span>Recent searches</span>
                </div>
                {recentSearches.map((search, index) => (
                  <div
                    key={`recent-${index}`}
                    className={`suggestion-item ${selectedIndex === filteredResults.length + index ? 'selected' : ''}`}
                    onClick={() => {
                      setQuery(search);
                      addToRecentSearches(search);
                    }}
                  >
                    <FontAwesomeIcon icon={faClock} className="suggestion-icon" />
                    <span>{search}</span>
                  </div>
                ))}
              </div>
            )}
            
            {filteredResults.length > 0 && (
              <div className="suggestions-section">
                <div className="section-header">
                  <FontAwesomeIcon icon={faFire} className="section-icon" />
                  <span>Popular results</span>
                </div>
                {filteredResults.slice(0, 8).map((item, index) => (
                  <div
                    key={item.id}
                    className={`suggestion-item ${selectedIndex === index ? 'selected' : ''}`}
                    onClick={() => handleSuggestionClick(item)}
                  >
                    <FontAwesomeIcon icon={getCategoryIcon(item.category)} className="suggestion-icon" />
                    <div className="suggestion-content">
                      <div className="suggestion-title">{item.title}</div>
                      <div className="suggestion-description">{item.description}</div>
                      <div className="suggestion-category">{item.category}</div>
                    </div>
                    <FontAwesomeIcon icon={faArrowRight} className="arrow-icon" />
                  </div>
                ))}
              </div>
            )}
            
            {query !== '' && filteredResults.length === 0 && (
              <div className="no-results">
                <FontAwesomeIcon icon={faSearch} className="no-results-icon" />
                <div className="no-results-text">
                  <div className="no-results-title">No results found</div>
                  <div className="no-results-subtitle">Try searching for something else</div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchBox;
