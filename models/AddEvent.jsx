import mongoose from "mongoose";

const AddEvent = new mongoose.Schema({
  title: { type: String, required: true },
  Organization: { type: String, required: true },
  date: { type: String, required: true },
  SpecialAppearence: { type: String, required: true },
  MaximumGuest: { type: Number, required: true },
  imageUrl: { type: String }, 
  location: { type: String, required: true },
  RegistrationFee: { type: String, required: true },
  description: { type: String },
  Event_Id:{type:String ,unique:true},
});

export default mongoose.models.AddEvent || mongoose.model("AddEvent", AddEvent);

