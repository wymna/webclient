import { Breadcrumb } from 'antd';
import { HomeOutlined } from '@ant-design/icons';

interface BreadcrumbNavProps {
    items: { title: string; href?: string }[];
}

export default function BreadcrumbNav({ items }: BreadcrumbNavProps) {
    const breadcrumbItems = [
        {
            title: (
                <>
                    <HomeOutlined />
                    <span>Home</span>
                </>
            ),
        },
        ...items.map(item => ({
            title: item.title,
        })),
    ];

    return (
        <div className="dashboard-breadcrumb">
            <Breadcrumb items={breadcrumbItems} />
        </div>
    );
}
