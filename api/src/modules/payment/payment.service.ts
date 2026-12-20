import { paymentCollection } from "./payment.model.ts";

const loadAllPayments = async()=>{
    const cursor = await paymentCollection.find();
    return cursor.toArray();

};

export default{
    loadAllPayments
};