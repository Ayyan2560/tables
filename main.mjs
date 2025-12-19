
window.Calculate_Table = function(event) {
    event.preventDefault();

  
    const start = Number(document.getElementById("start").value);
    const end = Number(document.getElementById("end").value);
    const table = Number(document.getElementById("table").value);

    const output = document.querySelector("#output");
    
    
    output.innerHTML = ""; 


    if (start > end) {
        output.innerHTML = "<div style='color: #ff4d4d;'>Start number must be smaller than End number</div>";
        return;
    }

    for (let i = start; i <= end; i++) {
        const result = `${table} X ${i} = ${i * table}`;
        
        output.innerHTML += `<div class="glass-row">${result}</div>`;
    }
}