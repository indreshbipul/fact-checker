import { Router } from "express";
import {user_request, getHistory} from '../controllers/Controllers.js'
const routes = Router()

routes.post('/search',user_request)
routes.post('/history', getHistory)

export default routes