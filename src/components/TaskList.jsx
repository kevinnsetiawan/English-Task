import React from 'react';

const TaskList = ({ tasks, memberName }) => {
    const [selectedTask, setSelectedTask] = React.useState(null);

    const handleTaskClick = (task) => {
        if (task.content) {
            setSelectedTask(task);
        } else if (task.link && task.link !== '#') {
            window.open(task.link, '_blank');
        }
    };

    const closeModal = () => {
        setSelectedTask(null);
    };

    return (
        <div className="task-section">
            <h2>Tasks for {memberName}</h2>
            <div className="task-grid">
                {tasks.map((task) => (
                    <div
                        key={task.id}
                        className={`task-card ${task.content || (task.link && task.link !== '#') ? 'clickable' : ''}`}
                        onClick={() => handleTaskClick(task)}
                    >
                        <h4>{task.title}</h4>
                        <p>{task.description}</p>
                    </div>
                ))}
            </div>

            {selectedTask && (
                <div className="modal-overlay" onClick={closeModal}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <button className="close-button" onClick={closeModal}>&times;</button>
                        <h3>{selectedTask.title}</h3>
                        <div className="modal-body">
                            {selectedTask.content.split('\n').map((paragraph, index) => (
                                <p key={index}>{paragraph}</p>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TaskList;
