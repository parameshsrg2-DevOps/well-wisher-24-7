import React from 'react';

function Contact() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h1 className="text-5xl font-bold text-primary mb-6">
              Contact Us
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              Get in touch with our pest control experts today.
            </p>

            <div className="bg-gray-800 rounded-lg p-6 mb-8">
              <h3 className="text-xl font-bold text-white mb-4">Corporate Office</h3>
              <p className="text-gray-300 mb-2">
                B Block, 4th Floor – 401, Asian Sun City,
              </p>
              <p className="text-gray-300 mb-2">
                Beside Sharath City Mall (AMB), Kondapur,
              </p>
              <p className="text-gray-300">
                Hyderabad, Telangana – 500084
              </p>
            </div>

            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-bold text-white mb-4">Registered Office</h3>
              <p className="text-gray-300 mb-2">
                Malkajgiri Rd, beside Power Care Electronic System,
              </p>
              <p className="text-gray-300">
                Bir Nagar, Babu Jagjivanram Colony, Malkajgiri, Hyderabad
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-white mb-4">Contact Information</h3>
              <ul className="space-y-4 text-gray-300">
                <li>
                  <span className="font-medium">Phone:</span>
                  <a href="tel:+919000186195" className="text-primary">+91 9000186195</a>
                </li>
                <li>
                  <span className="font-method">Email:</span>
                  <a href="mailto:contact@wellwisher247.com" className="text-primary">contact@wellwisher247.com</a>
                </li>
                <li>
                  <span className="font-medium">WhatsApp:</span>
                  <a href="https://wa.me/919000186195" className="text-primary">Chat on WhatsApp</a>
                </li>
              </ul>
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-primary mb-6">Send Us a Message</h2>
            <form className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label htmlFor="service" className="block text-sm font-medium mb-2">
                  Service Required *
                </label>
                <select
                  id="service"
                  name="service"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">Select a service</option>
                  <option value="termites">Termite Control</option>
                  <option value="cockroaches">Cockroach Control</option>
                  <option value="bedbugs">Bed Bug Control</option>
                  <option value="mosquito">Mosquito Control</option>
                  <option value="rodent">Rodent Control</option>
                  <option value="ants">Ant Control</option>
                  <option value="lizard">Lizard Control</option>
                  <option value="waterproofing">Waterproofing</option>
                  <option value="painting">Painting</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-primary text-white py-3 px-6 rounded-lg font-medium hover:opacity-90 transition-opacity"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;