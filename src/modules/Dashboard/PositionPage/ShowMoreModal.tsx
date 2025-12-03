import { Modal } from 'antd';
import CandidatesByStage from './CandidatesByStage';
import { Candidate } from '../../../mocks/candidates';
import { Position } from '../../../mocks/positions';

interface ShowMoreModalProps {
    visible: boolean;
    position: Position | null;
    candidates: Candidate[];
    onCancel: () => void;
    onCandidateClick: (candidate: Candidate) => void;
}

export default function ShowMoreModal({
    visible,
    position,
    candidates,
    onCancel,
    onCandidateClick,
}: ShowMoreModalProps) {
    if (!position) return null;

    return (
        <Modal
            title={position.name}
            open={visible}
            onCancel={onCancel}
            footer={null}
            width={1200}
            style={{ top: 20 }}
            bodyStyle={{ maxHeight: 'calc(100vh - 200px)', overflowY: 'auto' }}
        >
            <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 13, color: '#8c8c8c', marginBottom: 12 }}>
                    {position.description}
                </div>
                <div style={{ display: 'flex', gap: 24, fontSize: 13 }}>
                    <div><strong>Job Title:</strong> {position.jobTitle}</div>
                    <div><strong>Level:</strong> {position.level}</div>
                    <div><strong>HC:</strong> {position.hc}</div>
                </div>
            </div>
            <CandidatesByStage
                candidates={candidates}
                maxPerColumn={0}
                onCandidateClick={onCandidateClick}
            />
        </Modal>
    );
}
