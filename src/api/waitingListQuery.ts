import { BACKEND_API } from "@/constant";
import axios from "axios";

type AddWaitingListProps = {
  data: {
    fullname: string;
    email: string;
  };
};

export const addWaitingList = async (body: AddWaitingListProps) => {
  try {
    return axios.post(`/waiting-lists`, body, {
      baseURL: BACKEND_API,
      headers: {
        "Content-Type": "application/json",
      },
    });
  } catch (error) {
    console.log(error);
    throw new Error("Failed to add waitlist");
  }
};

// export const addWaitingList = async (body: AddWaitingListProps) => {
//   const res = await fetch(`${BACKEND_API}/waiting-lists`, {
//     body: JSON.stringify(body),
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//     },
//   });

//   return res.json();
// };
