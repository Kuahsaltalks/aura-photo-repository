import { PhotoAnalyzer } from './components/PhotoAnalyzer';
import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <PhotoAnalyzer />
      <Toaster position="top-center" />
    </div>
  );
}

export default App;
