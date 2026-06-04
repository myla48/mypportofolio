function Contact() {
  return (
    <div className="min-h-screen bg-pink-50 flex items-center justify-center p-8">
      <div className="max-w-md w-full">
        <h1 className="text-4xl font-bold text-pink-600 text-center mb-8">
          Contact Me
        </h1>
        <div className="bg-white rounded-2xl shadow-md p-8">
          <p className="text-gray-600 text-center mb-8">
            I'm available for freelance work. Let's build something amazing
            together!
          </p>

          {/* email */}
          <div className="flex items-center gap-4 mb-4 p-4 bg-pink-50 rounded-xl">
            <span className="text-2xl">📧</span>
            <div>
              <p className="text-gray-500 text-sm">Email</p>
              <p className="font-bold text-gray-800">
                ruhamazerihun2@gmail.com
              </p>
            </div>
          </div>

          {/* phone */}
          <div className="flex items-center gap-4 mb-4 p-4 bg-pink-50 rounded-xl">
            <span className="text-2xl">📱</span>
            <div>
              <p className="text-gray-500 text-sm">Phone</p>
              <p className="font-bold text-gray-800">+251 973 331 458</p>
            </div>
          </div>

          {/* location */}
          <div className="flex items-center gap-4 mb-4 p-4 bg-pink-50 rounded-xl">
            <span className="text-2xl">📍</span>
            <div>
              <p className="text-gray-500 text-sm">Location</p>
              <p className="font-bold text-gray-800">
                Addis Ababa, Ethiopia 🇪🇹
              </p>
            </div>
          </div>

          {/* availability */}
          <div className="flex items-center gap-4 p-4 bg-pink-50 rounded-xl">
            <span className="text-2xl">💼</span>
            <div>
              <p className="text-gray-500 text-sm">Availability</p>
              <p className="font-bold text-green-600">Available for work ✅</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
