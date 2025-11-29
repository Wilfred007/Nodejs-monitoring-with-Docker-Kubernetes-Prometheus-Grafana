import express from 'express'
import client from 'prom-client'

const PORT = process.env.PORT || 3001

const app = express();
const collectDefaultMetrics = client.collectDefaultMetrics;  // Collects default metrics from nodejs


// Collects default metrics from nodejs for every 5 seconds
collectDefaultMetrics({
    timeout: 5000
});
// Expose metrics endpoint
app.get('/metrics', async (req, res) => {
    res.set("Content-type", client.register.contentType);
    res.end(await client.register.metrics());
})
app.use(express.json())
app.get('/', (req, res) => {
    res.send("Monitoring app loaded!")
});
app.listen(PORT, () => {
    console.log(`Server is live on port ${PORT}`);
})