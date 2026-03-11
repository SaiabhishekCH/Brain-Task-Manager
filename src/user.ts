import express from 'express';
import { userModel , contentModel , linkModel ,  tagsModel } from './db';
import jwt from 'jsonwebtoken';
import z from 'zod';
import { JWT_SECRET } from './config';
const router = express.Router();
import { userMiddleware } from './middlewares';
import crypto from 'crypto';
import { random } from './utils';

router.use(express.json());

router.post('/signup' , async ( req , res ) => {
    const username = req.body.username;
    const password = req.body.password;
    const crctSchema = z.object({
        username : z.string(),
        password : z.string(),
    })
    const isCrrctSchema = crctSchema.safeParse(req.body);
    if( isCrrctSchema ){
        await userModel.create({
            username : username,
            password : password
        })
        res.json({
            message : "Signed up !"
        })
    }
    else{
        res.json({
            message : "Invalid creds"
        })
    }
})

router.post('/signin' , async ( req , res ) => {
    const username = req.body.username;
    const password = req.body.password;

    const searchUser = await userModel.findOne({
        username : username,
        password : password
    })

    if(searchUser){
        const token = jwt.sign({
            id : searchUser._id
        },JWT_SECRET)
        res.json({
            token : token
        })
    }
    else{
        res.json({
            message : " User not found "
        })
    }

})

router.post('/content'  , userMiddleware , async ( req  , res ): Promise<void> => {
    const link = req.body.link;
    const type = req.body.type;
    const title = req.body.title;

    await contentModel.create({
        link : link,
        type : type,
        title : title,
        //@ts-ignore
        userId : req.userId,
        tags : []
    });

    res.json({message  : " created !"})

})

// get content .. .

router.get('/content' , userMiddleware , async ( req , res ) => {
    // @ts-ignore
    const userId = req.userId;
    const foundUser = await userModel.findById(userId).select("-password");
    const foundContent = await contentModel.find({
        userId : userId
    })
    if( foundContent && foundUser){
        res.json({
            userInfo : foundUser,
            foundContent
        })
    }
    else{
        res.json({
            message : " no content found "
        })
    }
})

// deleting the existing content .. .

router.delete('/content/:id' , userMiddleware , async ( req , res ) =>{
    //@ts-ignore
    const id = req.params.id;
    console.log("The id is :" , id);
    await contentModel.deleteOne({
     _id : id
    })
    res.json({
        message : "deleted!"
    })
})
router.post('/link' , userMiddleware , async ( req , res )=>{
    //@ts-ignore
    const userId = req.userId;
    const foundContent = await contentModel.findOne({
        userId:userId
    });
    if( foundContent ){
        const hash = random();
        await linkModel.create({
            userId : userId,
            hash : hash
        })
        res.json({
            message : "created a sharable link successfully !",
            link : hash
        })
    }
    else{
        res.json({
            message : "usernot found"
        })
    }
})
router.get('/link/:sharedLink' , userMiddleware , async ( req , res )=>{
    const sharableLink = req.params.sharedLink;
    if(!sharableLink){
        res.json({
            message : "No sharable link "
        })
        return;
    }
    const foundLink = await linkModel.findOne({
        hash : sharableLink
    })

    if(!foundLink){
        res.json({
            message : "Incorrect Link"
        })
        return;
    }
    const userId = foundLink.userId;
    const user = await contentModel.findOne({
        userId : userId
    })
    if( !user ){
        res.json({
            message : "content not found"
        })
        return;
    }
    res.json({
        title : user.title
    })
})

export default router;