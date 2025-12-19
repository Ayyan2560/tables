function Calculate_Table(event){
    event.preventDefault()
    const start = document.getElementById("start").value;
    const end =   document.getElementById("end").value;
    const table = document.getElementById("table").value;
for(let i=start; i<=end; i++){
        console.log(`${table} x ${i} = ${table*i}`);
    }
}