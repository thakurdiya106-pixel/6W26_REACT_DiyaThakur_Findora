import ClaimModel from "../models/ClaimModel";
import { addDoc, collection } from "firebase/firestore";
import { db } from "../firebase/firebase";

class ClaimService {

    async add(data) {

        let newClaim = new ClaimModel();

        newClaim.foundItemId = data.foundItemId;
        newClaim.studentId = data.studentId;
        newClaim.proofOfOwnership = data.proofOfOwnership;
        newClaim.remarks = data.remarks;
        newClaim.claimStatus = "Pending";
        newClaim.verifiedBy = data.verifiedBy;
        newClaim.createdAt = Date.now();
        newClaim.updatedAt = Date.now();

        await addDoc(collection(db, "claims"), {
            ...newClaim
        });

    }

}

export default new ClaimService();