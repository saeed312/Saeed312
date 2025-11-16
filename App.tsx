import React, { useEffect, useState } from 'react';
import useLocalStorage from './hooks/useLocalStorage';
import type { Form, FormSubmission } from './types';
import Dashboard from './pages/Dashboard';
import FormBuilder from './pages/FormBuilder';
import FormViewer from './pages/FormViewer';
import Submissions from './pages/Submissions';
import Header from './components/Header';

const App: React.FC = () => {
  const [forms, setForms] = useLocalStorage<Form[]>('forms', []);
  const [submissions, setSubmissions] = useLocalStorage<FormSubmission[]>('submissions', []);
  const [route, setRoute] = useState(window.location.hash);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(window.location.hash);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (path: string) => {
    window.location.hash = path;
  };

  const renderPage = () => {
    const path = route.replace(/^#\//, '').split('/');
    const page = path[0];
    const id = path[1];

    switch (page) {
      case 'builder':
        return <FormBuilder forms={forms} setForms={setForms} formId={id} navigate={navigate} />;
      case 'form':
        return <FormViewer forms={forms} setSubmissions={setSubmissions} formId={id} navigate={navigate} />;
      case 'submissions':
        return <Submissions forms={forms} submissions={submissions} formId={id} navigate={navigate} />;
      default:
        return <Dashboard forms={forms} setForms={setForms} submissions={submissions} navigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Header navigate={navigate} />
      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        {renderPage()}
      </main>
    </div>
  );
};

export default App;
