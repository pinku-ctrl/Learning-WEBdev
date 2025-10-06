const express = require("express")

function calculateSum(n) {
    let ans = 0;
    for (let i = 0; i < n; ++i) {
        ans += i;
    }
    return ans;
}

const app = express();

// req, res => request and response

app.use(express.json());
app.get("/", function(req, res) {
    const n = req.query.n;//? query parameter like this http://localhost:3000/?n=30 and can be ?n=30&n==20&...

    const ans = calculateSum(n);
    res.send(ans.toString());
})

app.listen(3000);