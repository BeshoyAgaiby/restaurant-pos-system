import express from 'express';
import * as chatService from './chat.controller.js';

const chatRouter = express.Router();

chatRouter.post('/', chatService.chat);

export default chatRouter;