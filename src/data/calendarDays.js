const dateObject = {
    date:'',
    taskList:[],
    isCurrDate:false,
}

const january = {
    numDays:31,
    majorHolidays:[],
    birthdays:[],
}
const february = {
    numDays: 28,
    majorHolidays:[],
    birthdays:[],
}
const march = {
    numDays:31,
    majorHolidays:[],
    birthdays:[],
}
const april = {
    numDays:30,
    majorHolidays:[],
    birthdays:[],
}
const may = {
    numDays:30,
    majorHolidays:[],
    birthdays:[],
}
const june = {
    numDays:30,
    majorHolidays:[],
    birthdays:[],
}
const july = {
    numDays:31,
    majorHolidays:[],
    birthdays:[],
}
const august = {
    numDays:31,
    majorHolidays:[],
    birthdays:[],
}
const september = {
    numDays:30,
    majorHolidays:[],
    birthdays:[],
}
const october = {
    numDays:31,
    majorHolidays:[],
    birthdays:[],
}
const november = {
    numDays:30,
    majorHolidays:[],
    birthdays:[],
}
const december = {
    numDays:31,
    majorHolidays:[],
    birthdays:[],
}

export const months = {
    january,
    february,
    march,
    april,
    may,
    june,
    july,
    august,
    september,
    october,
    november,
    december
}

/* Object.keys(months).forEach(function(key, index) {
    let month = months[key]
    function thirtyDayMonth(month) {
        for (let i=0;i<month.days;i++) {
            month.dateArray = new Array(month.days).fill({
                date:1 + i,
                taskArray:[],
            })
            return (
                <>
                    <Day 
                        
                    />
                </>
            )
        }
        
    }
}) */

export default months