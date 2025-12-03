import { useState } from 'react';
import Pipeline from './Pipeline';
import PositionList from './PositionList';
import ShowMoreModal from './ShowMoreModal';
import CandidateDetailModal from './CandidateDetailModal';
import CreatePositionModal from './CreatePositionModal';
import { mockPositions, Position } from '../../../mocks/positions';
import { mockCandidates, Candidate, CandidateStage } from '../../../mocks/candidates';

interface PositionPageProps {
    projectId: string;
    projectName: string;
}

export default function PositionPage({ projectId, projectName }: PositionPageProps) {
    const [createModalVisible, setCreateModalVisible] = useState(false);
    const [showMoreModalVisible, setShowMoreModalVisible] = useState(false);
    const [candidateDetailModalVisible, setCandidateDetailModalVisible] = useState(false);
    const [selectedPosition, setSelectedPosition] = useState<Position | null>(null);
    const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);

    const projectPositions = mockPositions.filter(p => p.projectId === projectId);
    const projectCandidates = mockCandidates.filter(c =>
        projectPositions.some(p => p.id === c.positionId)
    );

    const pipelineStats = {
        submissions: 12,
        initialScreen: 2,
        interview: 112,
        pendingOffer: '5/12',
        hired: '1/12',
        archived: 1,
    };

    const handleShowMore = (position: Position, stage: CandidateStage) => {
        setSelectedPosition(position);
        setShowMoreModalVisible(true);
    };

    const handleCandidateClick = (candidate: Candidate) => {
        setSelectedCandidate(candidate);
        setCandidateDetailModalVisible(true);
    };

    const handleCreatePosition = (values: any) => {
        console.log('Create position:', values);
        setCreateModalVisible(false);
    };

    return (
        <>
            <Pipeline stats={pipelineStats} />
            <div style={{ marginBottom: 16 }}>
                <h1 style={{ fontSize: 24, fontWeight: 600, margin: 0 }}>{projectName}</h1>
            </div>
            <PositionList
                positions={projectPositions}
                candidates={projectCandidates}
                onCreatePosition={() => setCreateModalVisible(true)}
                onCandidateClick={handleCandidateClick}
                onShowMore={handleShowMore}
            />
            <ShowMoreModal
                visible={showMoreModalVisible}
                position={selectedPosition}
                candidates={selectedPosition ? mockCandidates.filter(c => c.positionId === selectedPosition.id) : []}
                onCancel={() => setShowMoreModalVisible(false)}
                onCandidateClick={handleCandidateClick}
            />
            <CandidateDetailModal
                visible={candidateDetailModalVisible}
                candidate={selectedCandidate}
                onCancel={() => setCandidateDetailModalVisible(false)}
            />
            <CreatePositionModal
                visible={createModalVisible}
                onCancel={() => setCreateModalVisible(false)}
                onSubmit={handleCreatePosition}
            />
        </>
    );
}
