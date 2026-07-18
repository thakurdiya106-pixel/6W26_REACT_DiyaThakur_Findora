import UserModel from "../models/UserModel";
 import { addDoc, collection } from "firebase/firestore";
import { db } from "../firebase/firebase";

class UserService {
  async add(data) {
    let newUser = new UserModel();

    newUser.name = data.name;
    newUser.email = data.email;
    newUser.phone = data.phone;
    newUser.course = data.course;
    newUser.semester = data.semester;
    newUser.profileImage = data.profileImage;
    newUser.userType = data.userType || "student";
    newUser.status = "active";
    newUser.createdAt = Date.now();
    newUser.updatedAt = Date.now();

    await addDoc(collection(db, "users"), { ...newUser });
  }
}

export default new UserService();