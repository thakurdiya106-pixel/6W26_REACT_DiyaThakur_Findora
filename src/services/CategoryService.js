import CategoryModel from "../models/CategoryModel";
import { addDoc, collection } from "firebase/firestore";
import { db } from "../firebase/firebase";

class CategoryService {

    async add(data) {

        let newCategory = new CategoryModel();

        newCategory.name = data.name;
        newCategory.description = data.description;
        newCategory.status = "active";
        newCategory.createdAt = Date.now();
        newCategory.updatedAt = Date.now();

        await addDoc(collection(db, "categories"), { ...newCategory });

    }

}

export default new CategoryService();