import { Day } from "./Day"

export function Month({days}) {
    const displayDays = days.map((day) => {
        return (
            <div className="day">
                <Day
                    date={day.date}
                />
            </div>
        )
    })
    return (
        
        <div className="month-container">
            {displayDays}
        </div>
    )
}