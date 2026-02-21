async function getStyle() {

    const gender = document.getElementById("gender").value;
    const style = document.getElementById("style").value;
    const occasion = document.getElementById("occasion").value;
    const color = document.getElementById("color").value;

    document.getElementById("output").innerText = "Loading...";

    try {
        const response = await fetch("/api/recommend", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ gender, style, occasion, color })
        });

        const data = await response.json();

        if (data.error) {
            document.getElementById("output").innerText = "Error: " + data.error;
        } else {
            document.getElementById("output").innerText = data.result;
        }

    } catch (error) {
        document.getElementById("output").innerText = "Server not running!";
    }
}