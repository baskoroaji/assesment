function calculateDayDifference() {
const startDateStr = document.getElementById("startDate").value;
const endDateStr = document.getElementById("endDate").value;
const diff = document.getElementById("dayDifference").value;
    const startDate = new Date(startDateStr);
    const endDate = new Date(endDateStr);
    const checkBox = document.getElementById("calculateDays")

    if (checkBox.checked){
        const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
        diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;

        document.getElementById("dayDifference").value = diffDays;
    }
    else {
        const diffTime = Math.abs(startDate.getTime() - endDate.getTime());
        diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

        document.getElementById("dayDifference").value = diffDays;
    }
        
}

function changeDayDifference() {
    const startDateStr = document.getElementById("startDate").value;
    const endDateStr = document.getElementById("endDate").value;
    const diff = document.getElementById("dayDifference").value;
    const checkBox = document.getElementById("calculateDays");
    const startDate = new Date(startDateStr);
    const endDateNew = new Date(startDate);
    const diffInt = parseInt(diff);

    if (checkBox.checked){
    endDateNew.setDate(startDate.getDate() + (diffInt - 1));
    document.getElementById("endDate").value = endDateNew.toISOString().split("T")[0]
    }
    else{
    endDateNew.setDate(startDate.getDate() + diffInt);
    document.getElementById("endDate").value = endDateNew.toISOString().split("T")[0]
    }
    

}