import { CalendarOutlined, RightOutlined } from '@ant-design/icons';

interface Task {
    type: string;
    date: string;
    description: string;
}

export default function PriorityTasks() {
    const tasks: Task[] = [
        {
            type: 'Interview',
            date: '2025/11/21',
            description: 'You have an interview at 3pm this afternoon',
        },
        {
            type: 'Interview',
            date: '2025/11/21',
            description: 'You have an interview at 3pm this afternoon',
        },
        {
            type: 'Interview',
            date: '2025/11/21',
            description: 'You have an interview at 3pm this afternoon',
        },
        {
            type: 'Interview',
            date: '2025/11/21',
            description: 'You have an interview at 3pm this afternoon',
        },
    ];

    return (
        <div className="priority-tasks">
            <div className="priority-tasks-header">
                <div className="priority-tasks-title">
                    <CalendarOutlined />
                    Priority tasks
                </div>
                <div className="priority-tasks-see-all">See all</div>
            </div>
            <div>
                {tasks.map((task, index) => (
                    <div key={index} className="priority-task-item">
                        <div className="priority-task-type">{task.type}</div>
                        <div className="priority-task-date">
                            <CalendarOutlined style={{ marginRight: 4, fontSize: 12 }} />
                            {task.date}
                        </div>
                        <div className="priority-task-desc">
                            {task.description}
                            <RightOutlined style={{ float: 'right', fontSize: 12 }} />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
