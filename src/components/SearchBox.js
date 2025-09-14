import React, { useState, useEffect, useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch, faUser, faFile, faFolder, faImage, faVideo, faCog, faPaperclip, faComments, faList, faLink, faExternalLinkAlt } from '@fortawesome/free-solid-svg-icons';
import searchData from '../data/searchData.json';
import './SearchBox.css';

const SearchBox = () => {
    const [isExpanded, setIsExpanded] = useState(false);
    const [query, setQuery] = useState('');
    const [filteredResults, setFilteredResults] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(-1);
    const [activeCategory, setActiveCategory] = useState('All');
    const [categoryCounts, setCategoryCounts] = useState({ All: 0, Files: 0, People: 0, Chats: 0, Lists: 0 });
    const [showSettings, setShowSettings] = useState(false);
    const [enabledCategories, setEnabledCategories] = useState({
        Files: true,
        People: true,
        Chats: false,
        Lists: false
    });
    const [showLinkCopied, setShowLinkCopied] = useState(false);

    const searchRef = useRef(null);
    const inputRef = useRef(null);

    // Filter search results based on query and category
    useEffect(() => {
        if (query.trim() === '') {
            setFilteredResults([]);
            setCategoryCounts({ All: 0, Files: 0, People: 0 });
            return;
        }

        const filtered = searchData.filter(item =>
            item.title.toLowerCase().includes(query.toLowerCase()) ||
            item.description.toLowerCase().includes(query.toLowerCase())
        ).sort((a, b) => b.popularity - a.popularity);

        // Filter by active category
        const categoryFiltered = activeCategory === 'All'
            ? filtered
            : filtered.filter(item => item.category === activeCategory);

        setFilteredResults(categoryFiltered);

        // Update category counts
        const filesCount = filtered.filter(item => item.category === 'Files').length;
        const peopleCount = filtered.filter(item => item.category === 'People').length;
        const chatsCount = filtered.filter(item => item.category === 'Chats').length;
        const listsCount = filtered.filter(item => item.category === 'Lists').length;
        setCategoryCounts({
            All: filtered.length,
            Files: filesCount,
            People: peopleCount,
            Chats: chatsCount,
            Lists: listsCount
        });
    }, [query, activeCategory]);

    // Handle search box click
    const handleSearchBoxClick = () => {
        if (!isExpanded) {
            setIsExpanded(true);
            setShowSuggestions(true);
            // Focus the input after a short delay to allow the expansion animation
            setTimeout(() => {
                inputRef.current?.focus();
            }, 200);
        }
    };

    // Handle search icon click
    const handleSearchIconClick = (e) => {
        e.stopPropagation();
        if (!isExpanded) {
            setIsExpanded(true);
            setShowSuggestions(true);
            setTimeout(() => {
                inputRef.current?.focus();
            }, 200);
        }
    };

    // Handle input focus
    const handleFocus = () => {
        setIsExpanded(true);
        setShowSuggestions(true);
    };

    // Handle input blur with delay to allow clicking on suggestions
    const handleBlur = () => {
        setTimeout(() => {
            // Only close if settings dropdown is not open and no suggestions are showing
            if (!showSettings && !showSuggestions) {
                setIsExpanded(false);
                setShowSuggestions(false);
                setSelectedIndex(-1);
            }
        }, 500);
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
    };

    // Handle keyboard navigation
    const handleKeyDown = (e) => {
        if (!showSuggestions) return;

        const totalItems = filteredResults.length;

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

    // Handle settings click
    const handleSettingsClick = (e) => {
        e.stopPropagation(); // Prevent closing the search
        e.preventDefault(); // Prevent any default behavior
        // Prevent blur from firing
        e.target.focus();
        setShowSettings(!showSettings);
    };

    // Handle toggle category
    const handleToggleCategory = (e, category) => {
        e.stopPropagation(); // Prevent closing the search
        setEnabledCategories(prev => ({
            ...prev,
            [category]: !prev[category]
        }));
    };

    // Handle link copy
    const handleLinkCopy = (e, item) => {
        e.stopPropagation();
        const link = `https://example.com/${item.type}/${item.id}`;
        navigator.clipboard.writeText(link).then(() => {
            setShowLinkCopied(true);
            setTimeout(() => setShowLinkCopied(false), 2000);
        });
    };

    // Highlight search terms in text
    const highlightText = (text, query) => {
        if (!query.trim()) return text;
        const regex = new RegExp(`(${query})`, 'gi');
        return text.replace(regex, '<mark>$1</mark>');
    };

    // Get icon for result type
    const getResultIcon = (type) => {
        const iconMap = {
            'person': faUser,
            'folder': faFolder,
            'file': faFile,
            'image': faImage,
            'video': faVideo,
            'default': faFile
        };
        return iconMap[type] || iconMap.default;
    };

    // Get status color
    const getStatusColor = (status) => {
        const colorMap = {
            'online': '#10B981',
            'away': '#F59E0B',
            'offline': '#6B7280'
        };
        return colorMap[status] || '#6B7280';
    };

    return (
        <div className="search-container" ref={searchRef}>
            {/* Link Copied Notification */}
            {showLinkCopied && (
                <div className="link-copied-notification">
                    <FontAwesomeIcon icon={faLink} />
                    Link copied!
                </div>
            )}

            <div
                className={`search-box ${isExpanded ? 'expanded' : ''}`}
                onClick={handleSearchBoxClick}
            >
                <div className="search-input-container">
                    <FontAwesomeIcon
                        icon={faSearch}
                        className="search-icon"
                        onClick={handleSearchIconClick}
                    />
                    <input
                        ref={inputRef}
                        type="text"
                        placeholder="Search..."
                        value={query}
                        onChange={handleInputChange}
                        onFocus={handleFocus}
                        onBlur={handleBlur}
                        onKeyDown={handleKeyDown}
                        className="search-input"
                    />
                    {query && (
                        <button onClick={clearSearch} className="clear-button">
                            Clear
                        </button>
                    )}
                    <FontAwesomeIcon
                        icon={faCog}
                        className="settings-icon"
                        onClick={handleSettingsClick}
                        onMouseDown={(e) => e.preventDefault()}
                    />
                </div>

                {showSuggestions && (
                    <div className="suggestions-dropdown" onClick={(e) => e.stopPropagation()}>
                        {/* Category Tabs - Only show when there are results */}
                        {query && (
                            <div className="category-tabs">
                                <button
                                    className={`category-tab ${activeCategory === 'All' ? 'active' : ''}`}
                                    onClick={() => setActiveCategory('All')}
                                >
                                    All {categoryCounts.All}
                                </button>
                                {enabledCategories.Files && (
                                    <button
                                        className={`category-tab ${activeCategory === 'Files' ? 'active' : ''}`}
                                        onClick={() => setActiveCategory('Files')}
                                    >
                                        <FontAwesomeIcon icon={faPaperclip} className="tab-icon" />
                                        Files {categoryCounts.Files}
                                    </button>
                                )}
                                {enabledCategories.People && (
                                    <button
                                        className={`category-tab ${activeCategory === 'People' ? 'active' : ''}`}
                                        onClick={() => setActiveCategory('People')}
                                    >
                                        <FontAwesomeIcon icon={faUser} className="tab-icon" />
                                        People {categoryCounts.People}
                                    </button>
                                )}
                                {enabledCategories.Chats && (
                                    <button
                                        className={`category-tab ${activeCategory === 'Chats' ? 'active' : ''}`}
                                        onClick={() => setActiveCategory('Chats')}
                                    >
                                        <FontAwesomeIcon icon={faComments} className="tab-icon" />
                                        Chats {categoryCounts.Chats}
                                    </button>
                                )}
                                {enabledCategories.Lists && (
                                    <button
                                        className={`category-tab ${activeCategory === 'Lists' ? 'active' : ''}`}
                                        onClick={() => setActiveCategory('Lists')}
                                    >
                                        <FontAwesomeIcon icon={faList} className="tab-icon" />
                                        Lists {categoryCounts.Lists}
                                    </button>
                                )}
                            </div>
                        )}

                        {/* Search Results */}
                        <div className="search-results">
                            {!query ? (
                                <div className="no-results">
                                    <div className="no-results-text">Start typing to search...</div>
                                </div>
                            ) : filteredResults.length > 0 ? (
                                filteredResults.map((item, index) => (
                                    <div
                                        key={item.id}
                                        className={`result-item ${selectedIndex === index ? 'selected' : ''}`}
                                        onClick={() => handleSuggestionClick(item)}
                                    >
                                        <div className="result-icon">
                                            {item.type === 'person' && item.avatar ? (
                                                <div className="avatar-container">
                                                    <img src={item.avatar} alt={item.title} className="avatar" />
                                                    {item.status && (
                                                        <div
                                                            className="status-indicator"
                                                            style={{ backgroundColor: getStatusColor(item.status) }}
                                                        />
                                                    )}
                                                </div>
                                            ) : (
                                                <FontAwesomeIcon
                                                    icon={getResultIcon(item.type)}
                                                    className="result-type-icon"
                                                />
                                            )}
                                        </div>
                                        <div className="result-content">
                                            <div
                                                className="result-title"
                                                dangerouslySetInnerHTML={{
                                                    __html: highlightText(item.title, query)
                                                }}
                                            />
                                            <div className="result-description">
                                                {item.fileCount && (
                                                    <span className="file-count">{item.fileCount}</span>
                                                )}
                                                {item.description}
                                            </div>
                                        </div>
                                        <div className="result-actions">
                                            <button
                                                className="link-button"
                                                onClick={(e) => handleLinkCopy(e, item)}
                                                title="Copy link"
                                            >
                                                <FontAwesomeIcon icon={faLink} />
                                            </button>
                                            <button
                                                className="external-link-button"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    window.open(`https://example.com/${item.type}/${item.id}`, '_blank');
                                                }}
                                                title="Open in new tab"
                                            >
                                                <FontAwesomeIcon icon={faExternalLinkAlt} />
                                            </button>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="no-results">
                                    <div className="no-results-text">No results found</div>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* Settings Dropdown */}
                {showSettings && (
                    <div className="settings-dropdown" onClick={(e) => e.stopPropagation()}>
                        <div className="settings-item" onClick={(e) => handleToggleCategory(e, 'Files')} onMouseDown={(e) => e.preventDefault()}>
                            <FontAwesomeIcon icon={faPaperclip} className="settings-icon-small" />
                            <span>Files</span>
                            <div className={`toggle-switch ${enabledCategories.Files ? 'active' : ''}`}>
                                <div className="toggle-slider"></div>
                            </div>
                        </div>
                        <div className="settings-item" onClick={(e) => handleToggleCategory(e, 'People')} onMouseDown={(e) => e.preventDefault()}>
                            <FontAwesomeIcon icon={faUser} className="settings-icon-small" />
                            <span>People</span>
                            <div className={`toggle-switch ${enabledCategories.People ? 'active' : ''}`}>
                                <div className="toggle-slider"></div>
                            </div>
                        </div>
                        <div className="settings-item" onClick={(e) => handleToggleCategory(e, 'Chats')} onMouseDown={(e) => e.preventDefault()}>
                            <FontAwesomeIcon icon={faComments} className="settings-icon-small" />
                            <span>Chats</span>
                            <div className={`toggle-switch ${enabledCategories.Chats ? 'active' : ''}`}>
                                <div className="toggle-slider"></div>
                            </div>
                        </div>
                        <div className="settings-item" onClick={(e) => handleToggleCategory(e, 'Lists')} onMouseDown={(e) => e.preventDefault()}>
                            <FontAwesomeIcon icon={faList} className="settings-icon-small" />
                            <span>Lists</span>
                            <div className={`toggle-switch ${enabledCategories.Lists ? 'active' : ''}`}>
                                <div className="toggle-slider"></div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SearchBox;
