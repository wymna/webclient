import { useState } from 'react';
import Pipeline from './Pipeline';
import ProjectTable from './ProjectTable';
import PriorityTasks from './PriorityTasks';
import CreateProjectModal from './CreateProjectModal';
import { mockProjects } from '../../../mocks/projects';

interface ProjectPageProps {
    onProjectClick: (projectId: string) => void;
}

export default function ProjectPage({ onProjectClick }: ProjectPageProps) {
    const [createModalVisible, setCreateModalVisible] = useState(false);

    const pipelineStats = {
        submissions: 50,
        initialScreen: '36',
        interview: 20,
        pendingOffer: '8/10',
        hired: '6/10',
        archived: 1,
    };

    const handleCreateProject = (values: any) => {
        console.log('Create project:', values);
        setCreateModalVisible(false);
        // In real app, would call API to create project
    };

    return (
        <>
            <div className="main-layout-grid">
                <div className="main-content-area">
                    <Pipeline stats={pipelineStats} />
                    <ProjectTable
                        projects={mockProjects}
                        onProjectClick={onProjectClick}
                        onCreateProject={() => setCreateModalVisible(true)}
                    />
                </div>
                <PriorityTasks />
            </div>
            <CreateProjectModal
                visible={createModalVisible}
                onCancel={() => setCreateModalVisible(false)}
                onSubmit={handleCreateProject}
            />
        </>
    );
}
