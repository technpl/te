import Chat from "../models/Chat.js";
import User from "../models/User.js";
import openai from "../configs/openai.js";
import axios from "axios";
import imageKit from "../configs/imageKit.js";


export const textMessageController = async (req, res) =>{
    try {
        
        const userId = req.user._id;
        if(req.user.credits < 1){
            return res.json({success: false, message: "You don't have enough credits"});
        }
        const { chatId, prompt } = req.body;

        const chat = await Chat.findByOne({user_id: chatId});
        chatmessages.push({role: "user", content: prompt, timestamp: Date.now(),
            isImage: false
        });
        const {choices} = await openai.chat.completions.create({
    model: "gemini-2.0-flash",
    messages: [
    
        {
            role: "user",
            content: prompt,
        },
    ],
});
const reply = {...choices[0].message, timestamp: Date.now(), isImage: false};
res.json({success: true, reply})

chatmessages.push(reply);
await chat.save();
await user.updateOne ({_id: useri=Id}, {$inc: {credits: -1}});


} catch (error) {
        res.json({success: false, message: error.message});
        
    }
}


// image message controller
export const imageMessageController = async (req, res) =>{
    try {
      const userId = req.user._id;
      
      if(req.user.credits <= 2){
        return res.json({success: false, message: "You don't have enough credits"});
      }

      const {prompt, chatId, isPublished} = req.body;


      const chat = await Chat.findOne({user_id: chatId});
        chat.messages.push({
            role: "user",
             content: prompt,
              timestamp: Date.now(),
              isImage: false
        });

        const encodedPrompt = encodeURIComponent(prompt);

        const generatedImageUrl = `${proccess.env.IMAGEKIT_URL_ENDPOINT}/ik-genimg-prompt-${encodedPrompt}/neptron/${Date.now()}.png?tr=w-512,h-512,fo-auto`;

        const aiImageResponse = await axios.get(generatedImageUrl, {responseType: 'arraybuffer'});



        const base64Image = `data:image/png;base64,${Buffer.from(aiImageResponse.data, 'binary').toString('base64')}`;

        const uploadResponse = await imageKit.upload({
            file: base64Image,
            fileName: `${Date.now()}.png`,
            folder: "neptron",
            isPrivateFile: false,
        });

       const reply = {
        role: "assistant",
        content: uploadResponse.url,
        timestamp: Date.now(),
        isImage: true,
       };
res.json({success: true, reply})
chat.messages.push(reply);
await chat.save();
await User.updateOne({_id: userId}, {$inc: {credits: -2}});
    } catch (error) {
        res.json({success: false, message: error.message});
    }
}