import { Menu, Dropdown, Avatar } from 'antd';
import { BellOutlined, HomeOutlined, TeamOutlined, CheckSquareOutlined, FileTextOutlined, SettingOutlined } from '@ant-design/icons';
import type { MenuProps } from 'antd';

interface HeaderProps {
    currentPage: string;
    onMenuClick: (key: string) => void;
}

export default function Header({ currentPage, onMenuClick }: HeaderProps) {
    const menuItems: MenuProps['items'] = [
        {
            key: 'home',
            icon: <HomeOutlined />,
            label: 'Home',
        },
        {
            key: 'resource-pool',
            icon: <TeamOutlined />,
            label: 'Resource pool',
        },
        {
            key: 'my-tasks',
            icon: <CheckSquareOutlined />,
            label: 'My tasks',
        },
        {
            key: 'offer',
            icon: <FileTextOutlined />,
            label: 'Offer',
        },
        {
            key: 'admin',
            icon: <SettingOutlined />,
            label: 'Admin',
        },
    ];

    const userMenuItems: MenuProps['items'] = [
        {
            key: 'profile',
            label: 'Profile',
        },
        {
            key: 'settings',
            label: 'Settings',
        },
        {
            type: 'divider',
        },
        {
            key: 'logout',
            label: 'Logout',
        },
    ];

    return (
        <div className="dashboard-header">
            <div className="dashboard-header-left">
                <div className="dashboard-logo">
                    <HomeOutlined style={{ marginRight: 8 }} />
                    Ashby Recruit
                </div>
                <Menu
                    mode="horizontal"
                    selectedKeys={[currentPage]}
                    items={menuItems}
                    className="dashboard-menu"
                    onClick={({ key }) => onMenuClick(key)}
                />
            </div>
            <div className="dashboard-header-right">
                <BellOutlined className="dashboard-notification" />
                <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                        <Avatar style={{ background: '#6366f1' }}>SJ</Avatar>
                        <span style={{ color: 'white', fontSize: 14 }}>Sarah Johnson</span>
                    </div>
                </Dropdown>
            </div>
        </div>
    );
}
