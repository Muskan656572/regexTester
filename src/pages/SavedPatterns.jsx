import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './SavedPatterns.css';
import Navbar from '../components/Home/Navbar';

function SavedPatterns() {
    const [patterns, setPatterns] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [editingPattern, setEditingPattern] = useState(null);
    const [isUpdating, setIsUpdating] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchPatterns = async () => {
            try {
                const token = localStorage.getItem('token');

                const response = await fetch(
                    `${import.meta.env.VITE_API_URL}/api/patterns`,
                    {
                        method: 'GET',
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const data = await response.json();

                if (response.ok) {
                    setPatterns(data.patterns);
                } else {
                    setError(data.message || 'Failed to fetch patterns');
                }

            } catch (error) {
                console.error('Fetch Patterns Error:', error);
                setError('Something went wrong. Please try again!');
            } finally {
                setLoading(false);
            }
        };

        fetchPatterns();
    }, []);

    const handleDelete = async (patternId) => {
    const confirmDelete = window.confirm(
        'Are you sure you want to delete this pattern?'
    );

    if (!confirmDelete) {
        return;
    }

    try {
        const token = localStorage.getItem('token');

        const response = await fetch(
            `${import.meta.env.VITE_API_URL}/api/patterns/${patternId}`,
            {
                method: 'DELETE',
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        if (response.ok) {
            setPatterns((prevPatterns) =>   // remove deleted pattern from frontend state
                prevPatterns.filter(
                    (pattern) => pattern._id !== patternId
                )
            );
        } else {
            alert(data.message || 'Failed to delete pattern');
        }

    } catch (error) {
        console.error('Delete Pattern Error:', error);
        alert('Something went wrong. Please try again!');
    }
    };

    const handleUpdate = async () => {

    if (!editingPattern.name.trim() || !editingPattern.regex.trim()) {
        alert('Pattern name and Regex are required!');
        return;
    }
        
    try {
        const token = localStorage.getItem('token');
        setIsUpdating(true);
        const response = await fetch(
            `${import.meta.env.VITE_API_URL}/api/patterns/${editingPattern._id}`,
            {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    name: editingPattern.name,
                    regex: editingPattern.regex,
                    description: editingPattern.description,
                    testString: editingPattern.testString
                })
            }
        );

        const data = await response.json();

        if (response.ok) {
            setPatterns((prevPatterns) =>
                prevPatterns.map((pattern) =>
                    pattern._id === editingPattern._id
                        ? data.pattern
                        : pattern
                )
            );

            setEditingPattern(null);
            alert('Pattern updated successfully!');
        } else {
            alert(data.message || 'Failed to update pattern');
        }

    } catch (error) {
        console.error('Update Pattern Error:', error);
        alert('Something went wrong. Please try again!');
    } finally {
        setIsUpdating(false);
    }
    };

    const handleUsePattern = (pattern) => {
        navigate('/regexTest', {
            state: {
                pattern: pattern.regex,
                sampleText: pattern.testString,
                flags: pattern.flags || [],
                name: pattern.name,
                description: pattern.description
            }
        });
    };
    return (
    <>
    <Navbar />
    <div className="saved-patterns-page">
        
        <h1>My Saved Patterns</h1>

        {editingPattern && (
            <div className="edit-pattern-form">
                <h2>Edit Pattern</h2>

                <input
                    type="text"
                    value={editingPattern.name}
                    onChange={(e) =>
                        setEditingPattern({
                            ...editingPattern,
                            name: e.target.value
                        })
                    }
                    placeholder="Pattern Name"
                />

                <input
                    type="text"
                    value={editingPattern.regex}
                    onChange={(e) =>
                        setEditingPattern({
                            ...editingPattern,
                            regex: e.target.value
                        })
                    }
                    placeholder="Regex"
                />

                <textarea
                    value={editingPattern.description}
                    onChange={(e) =>
                        setEditingPattern({
                            ...editingPattern,
                            description: e.target.value
                        })
                    }
                    placeholder="Description"
                />

                <textarea
                    value={editingPattern.testString}
                    onChange={(e) =>
                        setEditingPattern({
                            ...editingPattern,
                            testString: e.target.value
                        })
                    }
                    placeholder="Test String"
                />

                <button
                    type="button"
                    onClick={() => setEditingPattern(null)}
                >
                    Cancel
                </button>

                <button
                    type="button"
                    onClick={handleUpdate}
                    disabled={isUpdating}
                >
                     {isUpdating ? 'Updating...' : 'Save Changes'}
                </button>
            </div>
        )}

        {loading && <p>Loading patterns...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && patterns.length === 0 && (
            <p>You haven't saved any patterns yet.</p>
        )}

        {!loading && !error && patterns.length > 0 && (
            <div className="patterns-list">
                {patterns.map((pattern) => (
                    <div className="pattern-card" key={pattern._id}>
                        <h3>{pattern.name}</h3>
                        <p>{pattern.description}</p>
                        <code>{pattern.regex}</code>
                        <p className="pattern-flags">
                            Flags: {pattern.flags?.length ? pattern.flags.join(', ') : 'None'}
                        </p>
                        <p>{pattern.testString}</p>


                        
                        <div className="pattern-actions">
                            <button
                                className="edit-pattern-btn"
                                onClick={() => setEditingPattern(pattern)}
                            >
                                Edit
                            </button>

                            <button
                                className="delete-pattern-btn"
                                onClick={() => handleDelete(pattern._id)}
                            >
                                Delete
                            </button>

                            <button
                                className="use-pattern-btn"
                                onClick={() => handleUsePattern(pattern)}
                            >
                                Use Pattern
                            </button>
                        </div>

                    </div>
                ))}
            </div>
        )}
    </div>
    </>
);
}

export default SavedPatterns;