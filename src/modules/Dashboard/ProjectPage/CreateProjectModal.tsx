import { Modal, Form, Input, Select, InputNumber } from 'antd';

interface CreateProjectModalProps {
    visible: boolean;
    onCancel: () => void;
    onSubmit: (values: any) => void;
}

export default function CreateProjectModal({ visible, onCancel, onSubmit }: CreateProjectModalProps) {
    const [form] = Form.useForm();

    const handleSubmit = () => {
        form.validateFields().then(values => {
            onSubmit(values);
            form.resetFields();
        });
    };

    return (
        <Modal
            title="Create Project"
            open={visible}
            onCancel={onCancel}
            onOk={handleSubmit}
            okText="Save"
            cancelText="Cancel"
            width={600}
        >
            <Form form={form} layout="vertical">
                <Form.Item
                    name="name"
                    label="Project Name"
                    rules={[{ required: true, message: 'Please enter project name' }]}
                >
                    <Input placeholder="Enter project name" />
                </Form.Item>
                <Form.Item
                    name="businessCategory"
                    label="Business Category"
                    rules={[{ required: true, message: 'Please select business category' }]}
                >
                    <Select placeholder="Select category">
                        <Select.Option value="Pablo">Pablo</Select.Option>
                        <Select.Option value="Tech">Tech</Select.Option>
                        <Select.Option value="Finance">Finance</Select.Option>
                    </Select>
                </Form.Item>
                <Form.Item
                    name="clientPOC"
                    label="Client POC"
                    rules={[{ required: true, message: 'Please enter client POC' }]}
                >
                    <Input placeholder="Enter client POC" />
                </Form.Item>
                <Form.Item
                    name="poStatus"
                    label="PO Status"
                    rules={[{ required: true, message: 'Please select PO status' }]}
                >
                    <Select placeholder="Select PO status">
                        <Select.Option value="WithPO">With PO</Select.Option>
                        <Select.Option value="Without PO">Without PO</Select.Option>
                    </Select>
                </Form.Item>
                <Form.Item
                    name="totalPayRate"
                    label="Total Pay Rate"
                    rules={[{ required: true, message: 'Please enter total pay rate' }]}
                >
                    <InputNumber style={{ width: '100%' }} placeholder="Enter pay rate" min={0} />
                </Form.Item>
                <Form.Item
                    name="totalBillRate"
                    label="Total Bill Rate"
                    rules={[{ required: true, message: 'Please enter total bill rate' }]}
                >
                    <InputNumber style={{ width: '100%' }} placeholder="Enter bill rate" min={0} />
                </Form.Item>
                <Form.Item
                    name="totalHeadcount"
                    label="Total HC"
                    rules={[{ required: true, message: 'Please enter total headcount' }]}
                >
                    <InputNumber style={{ width: '100%' }} placeholder="Enter headcount" min={1} />
                </Form.Item>
                <Form.Item
                    name="type"
                    label="Project Type"
                    rules={[{ required: true, message: 'Please select project type' }]}
                >
                    <Select placeholder="Select project type">
                        <Select.Option value="Onshore">Onshore</Select.Option>
                        <Select.Option value="Dual-shore">Dual-shore</Select.Option>
                        <Select.Option value="Offshore">Offshore</Select.Option>
                    </Select>
                </Form.Item>
            </Form>
        </Modal>
    );
}
