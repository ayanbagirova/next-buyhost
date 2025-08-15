'use client';
import { createClient } from '@supabase/supabase-js';



const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function Contact() {
  

    async function contactForm(formData: FormData) {
      

        const rawFormData = {
            fullname: formData.get('fullname') as string,
            phone: formData.get('phone') as string,
            email: formData.get('email') as string,
        };


        const { error } = await supabase.from('contacts').insert([rawFormData]);

        if (error) {
            console.error('Error saving contact:', error.message);
        } else {
            console.log('Contact saved successfully!');
        }
    }

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
            <h1 className="text-3xl font-bold text-gray-800 mb-8">Contact Form</h1>
            <form
                action={contactForm}
                className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md space-y-5"
            >
                <div>
                    <label className="block text-gray-700 font-medium mb-1">Full Name</label>
                    <input
                        type="text"
                        name="fullname"
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        required
                    />
                </div>
                <div>
                    <label className="block text-gray-700 font-medium mb-1">Phone Number</label>
                    <input
                        type="tel"
                        name="phone"
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        required
                    />
                </div>
                <div>
                    <label className="block text-gray-700 font-medium mb-1">Email</label>
                    <input
                        type="email"
                        name="email"
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        required
                    />
                </div>

                <button
                    type="submit"
                   
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition disabled:opacity-50"
                >
                   Submit
                </button>
            </form>
        </div>
    );
}