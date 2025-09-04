const express = require("express");
const {connectToMongoDb} = require('./connect');
const urlRoute = require('./routes/url');
const URL = require('./models/url');
const app = express();
const PORT = 8001;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/url",urlRoute);
connectToMongoDb("mongodb://127.0.0.1:27017/shortUrl").then(() => console.log("Mongodb connected"));

app.get('/:shortId',async (req,res) => {
    const shortId = req.params.shortId;
    const entry = await URL.findOneAndUpdate({
        shortId
    },{$push:{visitHistory: {timestamp:Date.now()}}});
    res.redirect(entry.redirectURL);
});

app.listen(PORT,() => console.log(`Server Started at port:${PORT}`));