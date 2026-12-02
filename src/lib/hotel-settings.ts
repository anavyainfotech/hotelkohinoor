export interface HotelSettings {
  email: string;
  mobile: string;
  landline: string;
  whatsappNumber: string;
  address: string;
  upiId: string;
}

export const DEFAULT_HOTEL_SETTINGS: HotelSettings = {
  email: "kohinoorandsons@gmail.com",
  mobile: "+91 77396 50099",
  landline: "06189-223608",
  whatsappNumber: "917739650099",
  address: "Jai Prakash Chowk, Ward No. 4, Chainpur Road, Bhabua, Kaimur, Bihar – 821101",
  upiId: "paytm.s21hdas@pty",
};
