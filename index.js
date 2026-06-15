import express from "express";
import dotenv from "dotenv"
import cors from "cors"
import getNewsBBC from "./channels/bbc.js";
import getNewsNDTV from "./channels/ndtv.js";
import getNewsTHEHINDU from "./channels/thehindu.js";

const app = express();
dotenv.config();

app.use(cors());

app.get("/data", async (req, res) => {
    console.log("inside the rewuest");
    const bbc = await getNewsBBC();
    console.log("bbc done");
    const ndtv = await getNewsNDTV();
    console.log("ndtv done");
    const theHindu = await getNewsTHEHINDU();
    console.log("the hindu done");

    res.send([...bbc, ...ndtv, ...theHindu]);

    // res.send(ndtv);
    return;
})

app.get("/data/:channel", async (req, res) => {
    let channel = (req.params.channel);
    if (channel == "bbc") {
        const bbc = await getNewsBBC();
        console.log("bbc done");
        res.json(bbc);
        return;
    }
    else if (channel == "ndtv") {
        const ndtv = await getNewsNDTV();
        console.log("ndtv done");
        res.json(ndtv);
        return;
    }
    else if (channel == "the_hindu") {
        const theHindu = await getNewsTHEHINDU();
        console.log("the hindu done");
        res.json(theHindu);
        return;
    }
    res.status(400);
    res.json();
    return;
})

app.listen(process.env.PORT || 3003, () => {
    console.log("deployed 2 on http://localhost:3003/");
})