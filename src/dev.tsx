import React from 'react';
import { createRoot } from 'react-dom/client';
import 'semantic-ui-css/semantic.min.css';
import './theme/index.css';
import { Button } from 'semantic-ui-react';
import { BulkImporter } from './components/core';

// Regex pattern for extracting task ID from URL path
const TASK_ID_PATTERN = /\/administration\/importer-tasks\/(.+)$/;

const getTaskIdFromPath = (): string | null => {
  const path = window.location.pathname;
  const match = path.match(TASK_ID_PATTERN);
  return match ? match[1] : null;
};

const App: React.FC = () => {
  const taskId = getTaskIdFromPath();

  return (
    <div>
      {!taskId && <BulkImporter.Search />}
      {taskId && (
        <div>
          <Button
            basic
            size='small'
            onClick={() => {
              window.location.href = window.location.origin;
            }}
          >
            Back to List
          </Button>
          <BulkImporter.TaskDetails taskId={taskId} />
        </div>
      )}
    </div>
  );
};

createRoot(document.getElementById('root') as HTMLElement).render(<App />);
