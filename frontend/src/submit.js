// submit.js

import { useState } from 'react';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';
import './submit.css';
import './alert.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const Alert = ({ message, type, onClose }) => {
    if (!message) return null;
    
    return (
        <div className={`alert alert-${type}`}>
            <div className="alert-content">
                <div className="alert-header">
                    <span className="alert-icon">
                        {type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ'}
                    </span>
                    <h3 className="alert-title">
                        {type === 'success' ? 'Pipeline Analysis' : type === 'error' ? 'Error' : 'Info'}
                    </h3>
                    <button className="alert-close" onClick={onClose}>×</button>
                </div>
                <div className="alert-body">
                    {message}
                </div>
            </div>
        </div>
    );
};

export const SubmitButton = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [alert, setAlert] = useState(null);
    
    const selector = (state) => ({
        nodes: state.nodes,
        edges: state.edges,
    });
    
    const { nodes, edges } = useStore(selector, shallow);
    
    const handleSubmit = async () => {
        // Check if pipeline is empty
        if (nodes.length === 0) {
            setAlert({
                type: 'error',
                message: 'Please add at least one node to the pipeline before submitting.'
            });
            return;
        }
        
        setIsLoading(true);
        setAlert(null);
        
        try {
            const response = await fetch(`${API_URL}/pipelines/parse`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    nodes: nodes,
                    edges: edges,
                }),
            });
            
            if (!response.ok) {
                throw new Error(`Server error: ${response.status}`);
            }
            
            const data = await response.json();
            
            // Format the response message
            const dagStatus = data.is_dag 
                ? '✓ Valid DAG (no cycles detected)' 
                : '✕ Not a DAG (contains cycles)';
            
            const message = (
                <div className="alert-message-content">
                    <div className="alert-stat">
                        <span className="alert-stat-label">Nodes:</span>
                        <span className="alert-stat-value">{data.num_nodes}</span>
                    </div>
                    <div className="alert-stat">
                        <span className="alert-stat-label">Edges:</span>
                        <span className="alert-stat-value">{data.num_edges}</span>
                    </div>
                    <div className="alert-stat">
                        <span className="alert-stat-label">DAG Status:</span>
                        <span className={`alert-stat-value ${data.is_dag ? 'dag-valid' : 'dag-invalid'}`}>
                            {dagStatus}
                        </span>
                    </div>
                </div>
            );
            
            setAlert({
                type: data.is_dag ? 'success' : 'warning',
                message: message
            });
        } catch (error) {
            console.error('Error submitting pipeline:', error);
            setAlert({
                type: 'error',
                message: `Failed to submit pipeline: ${error.message}. Make sure the backend server is running on ${API_URL}`
            });
        } finally {
            setIsLoading(false);
        }
    };

    const handleCloseAlert = () => {
        setAlert(null);
    };

    return (
        <>
            <div className="submit-container">
                <button 
                    type="button" 
                    className={`submit-button ${isLoading ? 'loading' : ''}`}
                    onClick={handleSubmit}
                    disabled={isLoading}
                >
                    <span className="submit-button-icon">🚀</span>
                    <span>{isLoading ? 'Processing...' : 'Run Pipeline'}</span>
                </button>
            </div>
            {alert && (
                <Alert 
                    message={alert.message} 
                    type={alert.type} 
                    onClose={handleCloseAlert}
                />
            )}
        </>
    );
}
