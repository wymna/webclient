import { useState } from 'react';
import { Input, Button, Table } from 'antd';
import { PlusOutlined, SearchOutlined, DownOutlined, RightOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import { Position } from '../../../mocks/positions';
import { Candidate, CandidateStage } from '../../../mocks/candidates';
import CandidatesByStage from './CandidatesByStage';

interface PositionListProps {
    positions: Position[];
    candidates: Candidate[];
    onCreatePosition: () => void;
    onCandidateClick: (candidate: Candidate) => void;
    onShowMore: (position: Position, stage: CandidateStage) => void;
}

interface PositionData {
    key: string;
    jobTitle: string;
    level: string;
    hc: number;
    pendingOffer: number;
    hired: number;
    submissions: number;
    initialScreen: number;
    firstRound: number;
    secondRound: number;
}

export default function PositionList({
    positions,
    candidates,
    onCreatePosition,
    onCandidateClick,
    onShowMore,
}: PositionListProps) {
    const [searchText, setSearchText] = useState('');
    const [activeStageFilter, setActiveStageFilter] = useState<string | null>(null);
    const [expandedPositions, setExpandedPositions] = useState<Set<string>>(new Set());

    const stageFilters = ['1st round', '2st round', 'Email to', 'Change stage', 'Archived'];

    const togglePosition = (positionId: string) => {
        const newExpanded = new Set(expandedPositions);
        if (newExpanded.has(positionId)) {
            newExpanded.delete(positionId);
        } else {
            newExpanded.add(positionId);
        }
        setExpandedPositions(newExpanded);
    };

    const columns: ColumnsType<PositionData> = [
        {
            title: 'Job Title-Level',
            dataIndex: 'jobTitle',
            key: 'jobTitle',
        },
        {
            title: 'Level',
            dataIndex: 'level',
            key: 'level',
        },
        {
            title: 'HC',
            dataIndex: 'hc',
            key: 'hc',
        },
        {
            title: 'Pending Offer',
            dataIndex: 'pendingOffer',
            key: 'pendingOffer',
        },
        {
            title: 'Hired',
            dataIndex: 'hired',
            key: 'hired',
        },
        {
            title: 'Submissions',
            dataIndex: 'submissions',
            key: 'submissions',
        },
        {
            title: 'Initial Screen',
            dataIndex: 'initialScreen',
            key: 'initialScreen',
        },
        {
            title: 'First Round',
            dataIndex: 'firstRound',
            key: 'firstRound',
        },
        {
            title: 'Second Round',
            dataIndex: 'secondRound',
            key: 'secondRound',
        },
    ];

    const filteredPositions = positions.filter(position =>
        position.name.toLowerCase().includes(searchText.toLowerCase())
    );

    return (
        <div>
            <div className="stage-filters">
                {stageFilters.map(filter => (
                    <Button
                        key={filter}
                        className={`stage-filter-btn ${activeStageFilter === filter ? 'stage-filter-btn-active' : ''}`}
                        onClick={() => setActiveStageFilter(activeStageFilter === filter ? null : filter)}
                    >
                        {filter}
                    </Button>
                ))}
            </div>
            <div className="table-toolbar">
                <div className="table-toolbar-left">
                    <Input
                        placeholder="Search project..."
                        prefix={<SearchOutlined />}
                        value={searchText}
                        onChange={e => setSearchText(e.target.value)}
                        style={{ width: 300 }}
                    />
                </div>
                <Button type="primary" icon={<PlusOutlined />} onClick={onCreatePosition}>
                    Position
                </Button>
            </div>

            {filteredPositions.map(position => {
                const isExpanded = expandedPositions.has(position.id);
                const positionCandidates = candidates.filter(c => c.positionId === position.id);

                const positionData: PositionData[] = [{
                    key: position.id,
                    jobTitle: position.jobTitle,
                    level: position.level,
                    hc: position.hc,
                    pendingOffer: position.pendingOffer,
                    hired: position.hired,
                    submissions: position.submissions,
                    initialScreen: position.initialScreen,
                    firstRound: position.firstRound,
                    secondRound: position.secondRound,
                }];

                return (
                    <div key={position.id} className="position-card" style={{ marginBottom: 16 }}>
                        <div
                            className="position-card-header"
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                padding: '12px 16px',
                                background: '#fafafa',
                                borderBottom: '1px solid #f0f0f0',
                                cursor: 'pointer',
                            }}
                            onClick={() => togglePosition(position.id)}
                        >
                            {isExpanded ? <DownOutlined style={{ marginRight: 8 }} /> : <RightOutlined style={{ marginRight: 8 }} />}
                            <div style={{ flex: 1 }}>
                                <div style={{ fontSize: 16, fontWeight: 600, color: '#262626' }}>
                                    {position.name}
                                </div>
                                <div style={{ fontSize: 13, color: '#8c8c8c', marginTop: 4 }}>
                                    {position.description}
                                </div>
                            </div>
                        </div>

                        <Table
                            columns={columns}
                            dataSource={positionData}
                            pagination={false}
                            showHeader={true}
                            size="small"
                            onRow={() => ({
                                onClick: () => togglePosition(position.id),
                                style: { cursor: 'pointer' }
                            })}
                        />

                        {isExpanded && (
                            <div className="position-expanded-row">
                                <CandidatesByStage
                                    candidates={positionCandidates}
                                    maxPerColumn={5}
                                    onCandidateClick={onCandidateClick}
                                    onShowMore={(stage) => onShowMore(position, stage)}
                                />
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    );
}
