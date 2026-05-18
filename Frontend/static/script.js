async function fetchNews() {
    const topicElement = document.getElementById('topicInput');
    const filterElement = document.getElementById('sentimentFilter');
    const feed = document.getElementById('newsFeed');

    if (!topicElement || !filterElement ) {
        console.error("Could not find dropdown elements in the HTML.");
        return;
    }

    const topic = topicElement.value;
    const filter = filterElement.value;
    if (!topic) {
        alert("Please enter a topic first!");
        return;
    }

    // 1. Show Loading State
    feed.innerHTML = `
        <div style="text-align:center; padding: 50px;">
            <p>Scanning news for "${topic}" and analyzing sentiment...</p>
        </div>`;

    try {
        // 2. Send Asynchronous POST request to Flask
        const response = await fetch('/api/search', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ topic: topic,
                filter:filter })
        });

        const newsData = await response.json();
        console.log("Data from server:", newsData);
        // 3. Clear feed and render cards
        feed.innerHTML = "";

        if (newsData.length === 0) {
            feed.innerHTML = "<p>No news found for this topic.</p>";
            return;
        }
        const displayData = filter === "All" 
            ? newsData 
            : newsData.filter(item => item.sentiment.toLowerCase() === filter.toLowerCase());

        if (displayData.length === 0) {
            feed.innerHTML = `<p>No ${filter} news found for this topic.</p>`;
            return;
        }

displayData.forEach(item => {
    // 1. Calculate the percentage for the meter (Range -1 to 1 -> 0% to 100%)
    // Formula: ((score + 1) / 2) * 100
    const score =(item.sentiment_score !==undefined)? parseFloat(item.sentiment_score) : 0;
    const percentage = ((score + 1) / 2) * 100;

    // 2. Determine Color based on score
    let meterColor = "#9ca3af"; // Default Gray (Neutral)
    let sentimentIcon = "Neutral News ℹ️";
    
    if (score >=0.05){
        meterColor = "#22c55e"; // Green
        sentimentIcon = "Positive News ✅";
    } else if (score <=-0.05){
        meterColor = "#ef4444"; // Red
        sentimentIcon = "Negative News ❌";
    }

    // 3. Append updated HTML with the Meter UI
    feed.innerHTML += `
        <div class="card">
            <h2 class="sentiment-title">${sentimentIcon}</h2>
            <h3>${item.title}</h3>
            
            <div class="sentiment-container">
                <div class="sentiment-label">
                    <span>Negative</span>
                    <span class="score-badge" style="background-color: ${meterColor}">${score.toFixed(2)}</span>
                    <span>Positive</span>
                </div>
                <div class="meter-bg">
                    <div class="meter-bar" style="width: ${percentage}%; background-color: ${meterColor};"></div>
                    <div class="meter-center-line"></div>
                </div>
            </div>

            <a href="${item.url}" target="_blank" class="read-more">Read Full Article →</a>
        </div>
    `;
});

        // Clear input after search
        topicElement.value = " ";

    } catch (error) {
        console.error("Error fetching news:", error);
        feed.innerHTML = "<p style='color:red;'>Failed to fetch news. Check your connection or API key.</p>";
    }
}