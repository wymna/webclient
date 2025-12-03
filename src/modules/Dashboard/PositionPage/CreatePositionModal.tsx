import { Modal, Form, Input, Select, InputNumber } from 'antd';

interface CreatePositionModalProps {
    visible: boolean;
    onCancel: () => void;
    onSubmit: (values: any) => void;
}

export default function CreatePositionModal({ visible, onCancel, onSubmit }: CreatePositionModalProps) {
    const [form] = Form.useForm();

    const handleSubmit = () => {
        form.validateFields().then(values => {
            onSubmit(values);
            form.resetFields();
        });
    };

    return (
        <Modal
            title="Create Position"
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
                    label="Position Name"
                    rules={[{ required: true, message: 'Please enter position name' }]}
                >
                    <Input placeholder="Enter position name" />
                </Form.Item>
                <Form.Item
                    name="description"
                    label="Description"
                    rules={[{ required: true, message: 'Please enter description' }]}
                >
                    <Input.TextArea placeholder="Enter description" rows={3} />
                </Form.Item>
                <Form.Item
                    name="jobTitle"
                    label="Job Title"
                    rules={[{ required: true, message: 'Please enter job title' }]}
                >
                    <Input placeholder="Enter job title" />
                </Form.Item>
                <Form.Item
                    name="level"
                    label="Level"
                    rules={[{ required: true, message: 'Please select level' }]}
                >
                    <Select placeholder="Select level">
                        <Select.Option value="Junior">Junior</Select.Option>
                        <Select.Option value="Mid">Mid</Select.Option>
                        <Select.Option value="Senior">Senior</Select.Option>
                        <Select.Option value="Lead">Lead</Select.Option>
                        <Select.Option value="Nelson">Nelson</Select.Option>
                    </Select>
                </Form.Item>
                <Form.Item
                    name="hc"
                    label="Headcount"
                    rules={[{ required: true, message: 'Please enter headcount' }]}
                >
                    <InputNumber style={{ width: '100%' }} placeholder="Enter headcount" min={1} />
                </Form.Item>
            </Form>
        </Modal>
    );
}
