import '../styles/Day.css'
export function Day({date,taskArray}) {
/*     const [taskList,setTaskList] = useState([])
    function handleSetTaskList(e) {
        setTaskList([
            ...taskList,
            e.target.value
        ])
    }
    const listTasks = taskList.map((task) => {
        return (
            <div className="task">
                <input type="checkbox" />
                <h4>{task.name}</h4>
                <p>{task.desc}</p>
            </div>
        )
    }) */

    return (
        <div className='day-container'>
            <div className="date-head">
                {date}
            </div>
            <div className="date-content">
                <div className="task-container">
                    <button className='task-button'>+ Add Task</button>
                </div>
            </div>
        </div>
    )
}