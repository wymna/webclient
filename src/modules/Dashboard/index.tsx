import { useState } from 'react';
import Header from './Layout/Header';
import BreadcrumbNav from './Layout/Breadcrumb';
import ProjectPage from './ProjectPage';
import PositionPage from './PositionPage';
import { mockProjects } from '../../mocks/projects';
import '../../styles/dashboard.css';

type PageType = 'projects' | 'positions';

export default function Dashboard() {
  const [currentPage, setCurrentPage] = useState<PageType>('projects');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const handleMenuClick = (key: string) => {
    if (key === 'home') {
      setCurrentPage('projects');
      setSelectedProjectId(null);
    }
    // Handle other menu items as needed
  };

  const handleProjectClick = (projectId: string) => {
    setSelectedProjectId(projectId);
    setCurrentPage('positions');
  };

  const selectedProject = selectedProjectId
    ? mockProjects.find(p => p.id === selectedProjectId)
    : null;

  const breadcrumbItems =
    currentPage === 'projects'
      ? [{ title: 'Projects' }]
      : [{ title: 'Projects' }, { title: 'Position' }];

  return (
    <div className="dashboard-layout">
      <Header currentPage={currentPage === 'projects' ? 'home' : 'home'} onMenuClick={handleMenuClick} />
      <BreadcrumbNav items={breadcrumbItems} />
      <div className="dashboard-content">
        {currentPage === 'projects' && <ProjectPage onProjectClick={handleProjectClick} />}
        {currentPage === 'positions' && selectedProject && (
          <PositionPage projectId={selectedProject.id} projectName={selectedProject.name} />
        )}
      </div>
    </div>
  );
}