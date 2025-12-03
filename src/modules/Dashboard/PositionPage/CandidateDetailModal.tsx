import { Modal, Descriptions } from 'antd';
import { Candidate } from '../../../mocks/candidates';

interface CandidateDetailModalProps {
    visible: boolean;
    candidate: Candidate | null;
    onCancel: () => void;
}

export default function CandidateDetailModal({
    visible,
    candidate,
    onCancel,
}: CandidateDetailModalProps) {
    if (!candidate) return null;

    return (
        <Modal
            title={`Candidate Details - ${candidate.name}`}
            open={visible}
            onCancel={onCancel}
            footer={null}
            width={600}
        >
            <Descriptions column={1} bordered>
                <Descriptions.Item label="Name">{candidate.name}</Descriptions.Item>
                <Descriptions.Item label="GP1%">{candidate.gp1}</Descriptions.Item>
                <Descriptions.Item label="Notice Period">{candidate.noticePeriod}</Descriptions.Item>
                <Descriptions.Item label="Current Stage">{candidate.stage}</Descriptions.Item>
            </Descriptions>
            <div style={{ marginTop: 16, padding: 16, background: '#fafafa', borderRadius: 8 }}>
                <p style={{ margin: 0, color: '#8c8c8c', fontSize: 13 }}>
                    Additional candidate information and interview history will be displayed here.
                </p>
            </div>
        </Modal>
    );
}
