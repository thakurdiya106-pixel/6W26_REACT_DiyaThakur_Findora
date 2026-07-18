import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
} from "firebase/auth";

import { auth } from "../firebase/firebase";

class AuthService {

    // Register User
    async registerUser(email, password) {
        try {
            const userCredential = await createUserWithEmailAndPassword(
                auth,
                email,
                password
            );

            return userCredential;
        } catch (error) {
            throw error;
        }
    }

    // Login User
    async loginUser(email, password) {
        try {
            const userCredential = await signInWithEmailAndPassword(
                auth,
                email,
                password
            );

            return userCredential;
        } catch (error) {
            throw error;
        }
    }

    // Logout User
    async logoutUser() {
        try {
            await signOut(auth);
        } catch (error) {
            throw error;
        }
    }

}

export default new AuthService();