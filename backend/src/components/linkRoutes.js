import express from "express";
import {
    createLink,
    getLinks,
    getOneLink,
    deleteLink,
    redirect,
    trackClick,
} from "../components/linkController.js";


const router = express.Router();

router.post("/api/links", createLink);
router.get("/api/links", getLinks);
router.get("/api/links/:code", getOneLink);
router.delete("/api/links/:code", deleteLink);
router.post("/api/links/:code/click", trackClick);


// redirect must be last
router.get("/:code", redirect);

export default router;