import express from 'express'
import { get } from 'mongoose'
import { createproduct, deleteproduct, getproduct, updateproduct } from '../Controller/productcontroller.js'






const router=express.Router()


router.get('/',getproduct)
router.post('/',createproduct)
router.delete('/:id', deleteproduct)
router.put('/:id', updateproduct)



export default router 