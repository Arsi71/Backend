import productmodel from "../Models/productmodel.js"








export const getproduct=async(req,res)=>{
    try {
        const product=await productmodel.find({})
        res.status(200).json(product)
        
    } catch (error) {
        console.log(error)
        
    }

}

export const createproduct=async(req, res)=>{
    try {
        const {name,price,description,imageUrl}=req.body
        const product=await productmodel.create({
            name,
            price,
            description,
            imageUrl
        })
        res.status(200).json(product)

    } catch (error) {
        console.log(error)

    }
}   

export const updateproduct=async(req, res)=>{
    try {
        const {id}=req.params
        const product=await productmodel.findByIdAndUpdate(id,req.body,{
            new:true
        })
        res.status(200).json(product)

    } catch (error) {
        console.log(error)

    }
}   

export const deleteproduct=async(req, res)=>{
    try {
        const {id}=req.params
        const product=await productmodel.findByIdAndDelete(id)
        res.status(200).json("product deleted")

    } catch (error) {
        console.log(error)

    }
}   

