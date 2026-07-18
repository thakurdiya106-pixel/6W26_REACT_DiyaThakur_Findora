import LostItemModel from "../models/LostItemModel";
import { addDoc, collection } from "firebase/firestore";
import { db } from "../firebase/firebase";

class LostItemService {

    async add(data) {

        let newLostItem = new LostItemModel();

        newLostItem.studentId = data.studentId;
        newLostItem.categoryId = data.categoryId;
        newLostItem.itemName = data.itemName;
        newLostItem.description = data.description;
        newLostItem.locationLost = data.locationLost;
        newLostItem.lostDate = data.lostDate;
        newLostItem.image = data.image;
        newLostItem.rewardAmount = data.rewardAmount;
        newLostItem.status = "Open";
        newLostItem.createdAt = Date.now();
        newLostItem.updatedAt = Date.now();

        await addDoc(collection(db, "lostItems"), { ...newLostItem });

    }

}

export default new LostItemService();