import {z} from "zod";
import bcrypt from 'bcrypt';
import express from 'express';
import { ContentModel, LinkModel, UserModel } from './db.js';
import dotenv from "dotenv";
import jwt from 'jsonwebtoken';
import { userMiddleware } from './middleware.js';
import mongoose from "mongoose";
import { ta } from "zod/locales";
import { random } from "./utils.js";
import cors from "cors";

dotenv.config();

const app = express();

app.use(express.json());

app.use(cors());

const JWT_SECRET = process.env.JWT_SECRET as string;

// zod schema validation
const signupSchema = z.object({
    name: z.string().min(1, "Name is required"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters long")
})

const signinSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6)
})

const contentSchema = z.object({
    link: z.string().url("Invalid URL"),
    type: z.enum(['image', 'youtube', 'article', 'twitter']),
    title: z.string().min(1, "Title is required"),
    tags: z.array(z.string()).optional()
})



app.post("/api/v1/signup", async(req, res) => {
    try {
    
        const parsedData = signupSchema.safeParse(req.body);

        if(!parsedData.success){
            return res.status(400).send({message: "Invalid data", errors: parsedData.error.issues});
        }

        const { name, email, password } = parsedData.data;

        const existingUser = await UserModel.findOne({ email });
        if (existingUser) {
            return res.status(409).send({ message: "Email already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await UserModel.create({ name:name, email:email, password:hashedPassword });

        if(!user){
            return  res.status(500).send({message: "Error creating user"});
        }

        return res.status(201).send({message: "User created successfully"});

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Something went wrong",
        });
    }
})


app.post("/api/v1/signin", async (req, res) => {
    try {

        const parsedData = signinSchema.safeParse(req.body);

        if(!parsedData.success){
            return res.status(400).send({message: "Invalid data", errors: parsedData.error.issues});
        }

        const {email, password} = parsedData.data;

        const user = await UserModel.findOne({email: email});

        if(!user){
            return res.status(401).json({
                message: "Invalid email or password"
            })
        }

        const isPasswordCorrect = await bcrypt.compare(password, user.password);

        if(!isPasswordCorrect){
            return res.status(401).json({
                message: "Invalid email or password"
            })
        }

        const token = jwt.sign(
            { userId: user._id },
            JWT_SECRET,
            { expiresIn: "7d" }
        );

        return res.status(200).json({
            message: "Signin Successfull",
            token
        })
        
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Something went wrong",
        });
    }
})


app.post("/api/v1/content", userMiddleware, async (req, res) => {
    try {  
        const parsedData = contentSchema.safeParse(req.body);

        if(!parsedData.success){
            return res.status(400).send({message: "Invalid data", errors: parsedData.error.issues});
        }

        const { link, type, title, tags } = parsedData.data;

        const tagObjectIds = tags?.map(
            (tag) => new mongoose.Types.ObjectId(tag)
        );

        await ContentModel.create({
            link: link,
            type: type,
            title: title,
            tags: tagObjectIds || [],
            userId: (req as any).userId
        })

        return res.status(200).send({message: "Content added successfully"});
    
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Something went wrong",
        });
    }
})


app.get("/api/v1/content", userMiddleware, async (req, res) => {
    try {

        const userId = (req as any).userId;
        
        const contents = await ContentModel.find({ userId: userId }).populate("userId", "name email");

        return res.status(200).json({ contents });
        
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Something went wrong",
        });
    }
});


app.delete("/api/v1/content", userMiddleware, async(req, res) => {
    try {

        const userId = (req as any).userId;
        const { contentId } = req.body;

        if (!mongoose.Types.ObjectId.isValid(contentId)) {
            return res.status(400).json({ message: "Invalid contentId" });
        }

        const result = await ContentModel.deleteOne({ _id: contentId, userId: userId });

        if (result.deletedCount === 0) {
            return res.status(404).json({
                message: "Content not found or not authorized",
            }); 
        }

        return res.status(200).json({ message: "Content deleted successfully" });
        
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Something went wrong",
        });
    }
})


app.post("/api/v1/brain/share", userMiddleware, async (req, res) => {
    try {
        const share = req.body.share;

        if(share){

            const existingLink = await LinkModel.findOne({ userId: (req as any).userId });
            if(existingLink){
                return res.status(200).json({
                    message: "Already have shareable link",
                    link: "brain/" + existingLink.hash
                })
            }

            const hash = random(10);
            await LinkModel.create({
                userId: (req as any).userId,
                hash: hash
            })

            return res.status(200).json({
                message: "Updated Shareable link",
                link: "brain/" + hash
            })
        }else{
            await LinkModel.deleteOne({ userId: (req as any).userId });

            return res.status(200).json({
                message: "Updated Shareable link"
            })
        }


    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Something went wrong",
        });
    }
})


app.get("/api/v1/brain/:shareLink", async(req, res) => {
    try {

        const shareLink = req.params.shareLink;

        const link = await LinkModel.findOne({ hash: shareLink });

        if(!link){
            return res.status(404).json({
                message: "Link not found"
            })
        }

        const contents = await ContentModel.find({ userId: link.userId }).populate("userId", "name email");

        return res.status(200).json({ contents });


        
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Something went wrong",
        });
    }
})


app.listen(3000, () => {
    console.log("Server is running on port 3000");
});