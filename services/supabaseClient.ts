import { createClient } from '@supabase/supabase-js';
import { BookingStatus } from '../types';


const supabaseUrl = 'https://fbpgmbijedtjwetzmgns.supabase.co';
const supabaseKey = 'sb_publishable_jo_I1XmDGkQFMQoRIaITcw_UKFVYTBE'; 

if (supabaseUrl.includes('your-project-url') || supabaseKey.includes('PASTE_YOUR_REAL')) {
    // This will crash the app and show a clear error in the developer console,
    // preventing the app from running in a broken state.
    throw new Error("Supabase credentials are not set! Please update services/supabaseClient.ts with your project's URL and anon key. You can get these from your Supabase project's API settings.");
}


// Unified database type for the 'bookings' table.
// This supports both paid and free bookings, plus future payment gateway fields.
export type DbBooking = {
  id: string;
  eventId: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  pin: string;
  status: BookingStatus;
  checkedIn: boolean;
  createdAt: string;
  entryNumber: string | null;
  transactionId: string | null;
  paymentProof: string | null;
  paymentGatewayId: string | null;
  paymentStatus: string | null;
  amountPaid: number | null;
};


// Define the database schema for the Supabase client for type safety.
export interface Database {
  public: {
    Tables: {
      bookings: {
        Row: DbBooking;
        Insert: Partial<DbBooking>; // Using Partial for flexibility in insert payloads
        Update: Partial<DbBooking>;
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      BookingStatus: 'Pending' | 'Confirmed' | 'Rejected';
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
}


export const supabase = createClient<Database>(supabaseUrl, supabaseKey);