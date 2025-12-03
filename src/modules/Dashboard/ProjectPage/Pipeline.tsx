interface PipelineStats {
    submissions: number;
    initialScreen: string;
    interview: number;
    pendingOffer: string;
    hired: string;
    archived: number;
}

interface PipelineProps {
    stats: PipelineStats;
}

export default function Pipeline({ stats }: PipelineProps) {
    const cards = [
        { title: 'Submissions', value: stats.submissions },
        { title: 'Initial screen', value: stats.initialScreen },
        { title: 'Interview', value: stats.interview },
        { title: 'Pending offer', value: stats.pendingOffer },
        { title: 'Hired', value: stats.hired },
        { title: 'Archived', value: stats.archived },
    ];

    return (
        <div className="pipeline-container">
            {cards.map((card, index) => (
                <div key={index} className="pipeline-card">
                    <div className="pipeline-card-title">{card.title}</div>
                    <div className="pipeline-card-value">{card.value}</div>
                </div>
            ))}
        </div>
    );
}
