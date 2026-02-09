import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import ClientList from './pages/ClientList';
import WebsiteMaster from './pages/WebsiteMaster';
import LayoutBuilder from './pages/LayoutBuilder';
import BlockLibrary from './pages/BlockLibrary';
import NewPageWizard from './pages/NewPageWizard';
import PageBuilder from './pages/PageBuilder';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="clients" element={<ClientList />} />
          <Route path="websites" element={<WebsiteMaster />} />
          <Route path="layouts" element={<LayoutBuilder />} />
          <Route path="blocks" element={<BlockLibrary />} />
          <Route path="new-page" element={<NewPageWizard />} />
        </Route>
        <Route path="/page-builder" element={<PageBuilder />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
