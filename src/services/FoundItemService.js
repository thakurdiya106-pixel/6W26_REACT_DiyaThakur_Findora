import FoundItemModel from "../models/FoundItemModel";
import { addDoc, collection } from "firebase/firestore";
import { db } from "../firebase/firebase";

class FoundItemService {

    async add(data) {

        let newFoundItem = new FoundItemModel();

        newFoundItem.studentId = data.studentId;
        newFoundItem.categoryId = data.categoryId;
        newFoundItem.itemName = data.itemName;
        newFoundItem.description = data.description;
        newFoundItem.locationFound = data.locationFound;
        newFoundItem.foundDate = data.foundDate;
        newFoundItem.image = data.image;
        newFoundItem.currentLocation = data.currentLocation;
        newFoundItem.status = "Available";
        newFoundItem.createdAt = Date.now();
        newFoundItem.updatedAt = Date.now();

        await addDoc(collection(db, "foundItems"), {
            ...newFoundItem
        });

    }

}

export default new FoundItemService();