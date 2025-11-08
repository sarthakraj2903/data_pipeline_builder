import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">
            <span className="app-title-icon">⚡</span>
            Pipeline Builder
          </h1>
          <p className="app-subtitle">Create and manage your data processing pipelines</p>
        </div>
      </header>
      <div className="app-main">
        <aside className="app-sidebar">
          <PipelineToolbar />
        </aside>
        <main className="app-content">
          <PipelineUI />
        </main>
      </div>
      <footer className="app-footer">
        <SubmitButton />
      </footer>
    </div>
  );
}

export default App;
