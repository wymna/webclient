import { Button } from 'antd';
import CandidateCard from './CandidateCard';
import { Candidate, CandidateStage } from '../../../mocks/candidates';

interface CandidatesByStageProps {
    candidates: Candidate[];
    maxPerColumn?: number;
    onCandidateClick: (candidate: Candidate) => void;
    onShowMore?: (stage: CandidateStage) => void;
}

export default function CandidatesByStage({
    candidates,
    maxPerColumn = 5,
    onCandidateClick,
    onShowMore,
}: CandidatesByStageProps) {
    const stages: CandidateStage[] = [
        'Pending Offer',
        'Hired',
        'Submissions',
        'Initial Screen',
        'First Round',
        'Second Round',
    ];

    const candidatesByStage = stages.reduce((acc, stage) => {
        acc[stage] = candidates.filter(c => c.stage === stage);
        return acc;
    }, {} as Record<CandidateStage, Candidate[]>);

    return (
        <div className="candidates-grid">
            {stages.map(stage => {
                const stageCandidates = candidatesByStage[stage];
                const displayCandidates = maxPerColumn > 0
                    ? stageCandidates.slice(0, maxPerColumn)
                    : stageCandidates;
                const hasMore = maxPerColumn > 0 && stageCandidates.length > maxPerColumn;

                return (
                    <div key={stage} className="candidates-column">
                        <div className="candidates-column-header">
                            {stage} ({stageCandidates.length})
                        </div>
                        {displayCandidates.map(candidate => (
                            <CandidateCard
                                key={candidate.id}
                                candidate={candidate}
                                onCardClick={onCandidateClick}
                            />
                        ))}
                        {hasMore && onShowMore && (
                            <div style={{ marginTop: 8, textAlign: 'center' }}>
                                <Button
                                    type="dashed"
                                    block
                                    onClick={() => onShowMore(stage)}
                                    style={{ color: '#6366f1', borderColor: '#6366f1' }}
                                >
                                    More
                                </Button>
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    );
}
