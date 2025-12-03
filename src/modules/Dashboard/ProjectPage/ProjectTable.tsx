import { useState } from 'react';
import { Table, Input, Select, Button, Tag } from 'antd';
import { PlusOutlined, SearchOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import { Project } from '../../../mocks/projects';

interface ProjectTableProps {
    projects: Project[];
    onProjectClick: (projectId: string) => void;
    onCreateProject: () => void;
}

export default function ProjectTable({ projects, onProjectClick, onCreateProject }: ProjectTableProps) {
    const [filterStatus, setFilterStatus] = useState<'Active' | 'Closed' | 'All'>('Active');
    const [searchText, setSearchText] = useState('');

    const columns: ColumnsType<Project> = [
        {
            title: 'Project name',
            dataIndex: 'name',
            key: 'name',
            render: (text, record) => (
                <a onClick={() => onProjectClick(record.id)} style={{ color: '#6366f1', fontWeight: 500 }}>
                    {text}
                </a>
            ),
        },
        {
            title: 'Business category',
            dataIndex: 'businessCategory',
            key: 'businessCategory',
        },
        {
            title: 'PO status',
            dataIndex: 'poStatus',
            key: 'poStatus',
        },
        {
            title: 'Total Bill rate',
            dataIndex: 'totalBillRate',
            key: 'totalBillRate',
        },
        {
            title: 'Total Pay rate',
            dataIndex: 'totalPayRate',
            key: 'totalPayRate',
        },
        {
            title: 'Total headcount',
            dataIndex: 'totalHeadcount',
            key: 'totalHeadcount',
        },
        {
            title: 'Type',
            dataIndex: 'type',
            key: 'type',
            render: (type: string) => {
                const colorMap: Record<string, string> = {
                    'Onshore': 'blue',
                    'Dual-shore': 'cyan',
                    'Offshore': 'green',
                };
                return <Tag color={colorMap[type] || 'default'}>{type}</Tag>;
            },
        },
        {
            title: 'Client POC',
            dataIndex: 'clientPOC',
            key: 'clientPOC',
        },
    ];

    const filteredProjects = projects.filter(project => {
        const matchesStatus = filterStatus === 'All' || project.status === filterStatus;
        const matchesSearch = project.name.toLowerCase().includes(searchText.toLowerCase());
        return matchesStatus && matchesSearch;
    });

    return (
        <div className="table-container">
            <div className="table-header">
                <div className="table-title">Projects</div>
            </div>
            <div className="table-toolbar">
                <div className="table-toolbar-left">
                    <Select
                        value={filterStatus}
                        onChange={setFilterStatus}
                        style={{ width: 120 }}
                        options={[
                            { value: 'All', label: 'Filter' },
                            { value: 'Active', label: 'Active' },
                            { value: 'Closed', label: 'Closed' },
                        ]}
                    />
                    <Input
                        placeholder="Search project..."
                        prefix={<SearchOutlined />}
                        value={searchText}
                        onChange={e => setSearchText(e.target.value)}
                        style={{ width: 300 }}
                    />
                </div>
                <Button type="primary" icon={<PlusOutlined />} onClick={onCreateProject}>
                    Project
                </Button>
            </div>
            <div className="project-table-container">
                <Table
                    columns={columns}
                    dataSource={filteredProjects}
                    rowKey="id"
                    pagination={{
                        pageSize: 10,
                        showSizeChanger: false,
                        showTotal: (total, range) => `Page ${Math.ceil(range[0] / 10)} of ${Math.ceil(total / 10)}`,
                    }}
                />
            </div>
        </div>
    );
}
