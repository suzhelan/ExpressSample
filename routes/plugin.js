const express = require('express');
const router = express.Router();

const pluginInfo = require("../mapper/pluginInfo");

router.get("/all", async (req, res, next) => {
    const pluginInfoList = await pluginInfo.findAll();
    res.json(pluginInfoList);
})
//add
router.get("/add", async function (req, res, next) {
    await pluginInfo.create({
        name: "名字",
        description: "描述"
    });

    res.json("添加成功")
})

module.exports = router;