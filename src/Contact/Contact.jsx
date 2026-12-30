import { useState } from "react"
import emailjs from "@emailjs/browser"

export default function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData);
        /* Call emailjs to send the form data */
        emailjs.send("service_649rxkg", "template_uk1t98b", formData, "7cLF-__xOxAdeOZ_d")
            .then((response) => {
                console.log("SUCCESS!", response.status, response.text);
            }, (error) => {
                console.log("FAILED...", error);
            });
    }


    return (
        <div className="max-w-[1000px] h-[500px] bg-black/20 mx-auto p-8 mt-[15px] rounded-lg">
            <h2 className="mb-6 border-b-2 border-[#777B82] pb-2 text-center text-xl font-bold text-[#F5F5F4]">
                Contact Me
            </h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={formData.name}
                    onChange={handleChange}
                    className="rounded-lg border border-white/10 bg-[#303237] px-3 py-2 text-[#F5F5F4] placeholder:text-[#777B82]"
                />
                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    className="rounded-lg border border-white/10 bg-[#303237] px-3 py-2 text-[#F5F5F4] placeholder:text-[#777B82]"
                />
                <textarea
                    name="message"
                    placeholder="Message"
                    value={formData.message}
                    onChange={handleChange}
                    className="max-h-[200px] rounded-lg border border-white/10 bg-[#303237] px-3 py-2 text-[#F5F5F4] placeholder:text-[#777B82]"
                />
                <button type="submit" className="rounded-lg bg-[#45484F] px-4 py-2 text-[#F5F5F4] hover:bg-[#5A5D63]">
                    Send
                </button>
            </form>
        </div>
    )
}