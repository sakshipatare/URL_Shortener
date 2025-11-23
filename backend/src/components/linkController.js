import Link from "../components/link.js";

export const createLink = async (req, res) => {
    const { url, code } = req.body;

    try {
        // URL validation
        try {
            const valid = new URL(url);
            if (!valid.protocol.startsWith("http")) {
                return res.status(400).json({ error: "URL must start with http or https." });
            }
        } catch (err) {
            return res.status(400).json({ error: "Invalid URL format." });
        }

        // Code validation (optional)
        if (code) {
            const regex = /^[A-Za-z0-9]{6,8}$/;
            if (!regex.test(code)) {
                return res.status(400).json({
                    error: "Code must be 6–8 characters and only letters/numbers."
                });
            }
        }

        // Duplicate code check
        const exists = await Link.findOne({ code });
        if (exists) return res.status(409).json({ error: "Code already exists" });

        // Create link
        const newLink = await Link.create({ url, code });
        res.status(201).json(newLink);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


export const getLinks = async (req, res) => {
    const links = await Link.find().sort({ _id: -1 });
    res.json(links);
};

export const getOneLink = async (req, res) => {
    const link = await Link.findOne({ code: req.params.code });
    if (!link) return res.status(404).json({ error: "Not found" });
    res.json(link);
};

export const deleteLink = async (req, res) => {
    const result = await Link.findOneAndDelete({ code: req.params.code });
    if (!result) return res.status(404).json({ error: "Not found" });
    res.json({ success: true });
};

export const redirect = async (req, res) => {
    const link = await Link.findOne({ code: req.params.code });
    if (!link) return res.status(404).send("Link not found");

    link.clicks += 1;
    link.lastClicked = new Date();
    await link.save();

    res.redirect(302, link.url);
};

export const trackClick = async (req, res) => {
    try {
        const link = await Link.findOneAndUpdate(
            { code: req.params.code },
            { 
                $inc: { clicks: 1 },
                $set: { lastClicked: new Date() }
            },
            { new: true }
        );

        if (!link) return res.status(404).json({ error: "Not found" });

        res.json(link);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
