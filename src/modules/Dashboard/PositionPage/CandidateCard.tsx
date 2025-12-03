import { Checkbox } from 'antd';
import { Candidate } from '../../../mocks/candidates';

interface CandidateCardProps {
    candidate: Candidate;
    onCardClick: (candidate: Candidate) => void;
    onCheckChange?: (candidateId: string, checked: boolean) => void;
}

export default function CandidateCard({ candidate, onCardClick, onCheckChange }: CandidateCardProps) {
    return (
        <div className="candidate-card" onClick={() => onCardClick(candidate)}>
            <Checkbox
                className="candidate-card-checkbox"
                onClick={e => e.stopPropagation()}
                onChange={e => onCheckChange?.(candidate.id, e.target.checked)}
            />
            <div className="candidate-card-content">
                <div className="candidate-card-name">{candidate.name}</div>
                <div className="candidate-card-info">{candidate.gp1}</div>
                <div className="candidate-card-info">{candidate.noticePeriod}</div>
            </div>
        </div>
    );
}
