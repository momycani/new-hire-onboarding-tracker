import { doc, setDoc } from "firebase/firestore";
import { db } from "../lib/firebase";
import { seedOnboardees } from "../data/seedData";

function SeedData() {
  async function handleSeedData() {
    try {
      for (const onboardee of seedOnboardees) {
        await setDoc(doc(db, "onboardees", onboardee.id), onboardee);
      }

      alert("Seed data added successfully!");
    } catch (error) {
      console.error(error);
      alert("Something went wrong while adding seed data.");
    }
  }

  return (
    <main>
      <h1>Seed Firestore Data</h1>
      <p>
        This temporary page adds sample onboardees and document checklists to
        Firestore.
      </p>

      <button onClick={handleSeedData}>Add Seed Data</button>
    </main>
  );
}

export default SeedData;