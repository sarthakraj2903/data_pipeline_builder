// toolbar.js

import { DraggableNode } from './draggableNode';
import './toolbar.css';

export const PipelineToolbar = () => {

    return (
        <div className="toolbar-container">
            <div className="toolbar-content">
                <div className="toolbar-section">
                    <h3 className="toolbar-section-title">
                        <span className="toolbar-section-icon">📦</span>
                        Basic Nodes
                    </h3>
                    <div className="toolbar-nodes-grid">
                        <DraggableNode type='customInput' label='Input' />
                        <DraggableNode type='llm' label='LLM' />
                        <DraggableNode type='customOutput' label='Output' />
                        <DraggableNode type='text' label='Text' />
                    </div>
                </div>
                
                <div className="toolbar-section">
                    <h3 className="toolbar-section-title">
                        <span className="toolbar-section-icon">✨</span>
                        Advanced Nodes
                    </h3>
                    <p className="toolbar-section-description">Built with BaseNode abstraction</p>
                    <div className="toolbar-nodes-grid">
                        <DraggableNode type='conditional' label='Conditional' />
                        <DraggableNode type='transform' label='Transform' />
                        <DraggableNode type='merge' label='Merge' />
                        <DraggableNode type='split' label='Split' />
                        <DraggableNode type='filter' label='Filter' />
                    </div>
                </div>
            </div>
        </div>
    );
};
